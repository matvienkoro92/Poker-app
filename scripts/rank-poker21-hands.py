#!/usr/bin/env python3
"""Rank anonymous Hold'em highlights from a local Poker21 JSONL export."""
import argparse
from collections import Counter, defaultdict
import json
from itertools import groupby
from pathlib import Path
import runpy

imp = runpy.run_path(str(Path(__file__).with_name('import-poker21-json.py')))
RANKS = '23456789TJQKA'
DECK = {r+s for r in RANKS for s in 'cdhs'}
NAMES = ['Старшая карта','Пара','Две пары','Тройка','Стрит','Флеш','Фулл-хаус','Каре','Стрит-флеш']
COST = {18,19,92,2,3,5,20}
LIMITS = [25,20,15,15,10,10,5]


def strength(cards):
    """Best five out of 5–7 cards, including ace-low straights."""
    def straight(rs):
        rs = set(rs)
        if 14 in rs:
            rs.add(1)
        return next((i for i in range(14,4,-1) if all(i-j in rs for j in range(5))),0)

    ranks = sorted((RANKS.index(c[0])+2 for c in cards), reverse=True)
    groups = Counter(ranks)
    pairs = [r for r in groups if groups[r]>=2]
    trips = [r for r in pairs if groups[r]>=3]
    flush = []
    for suit, n in Counter(c[1] for c in cards).items():
        if n>=5:
            flush = sorted((RANKS.index(c[0])+2 for c in cards if c[1]==suit),reverse=True)
            if straight(flush):
                return (8, straight(flush))
    for r in trips:
        if groups[r]==4:
            return (7,r,max(k for k in ranks if k!=r))
    if trips and len(pairs)>1:
        return (6,trips[0],max(k for k in pairs if k!=trips[0]))
    if flush:
        return (5,*flush[:5])
    if straight(ranks):
        return (4,straight(ranks))
    if trips:
        return (3,trips[0],*[r for r in ranks if r!=trips[0]][:2])
    if len(pairs)>=2:
        return (2,*pairs[:2],max(k for k in ranks if k not in pairs[:2]))
    if pairs:
        return (1,pairs[0],*[r for r in ranks if r!=pairs[0]][:3])
    return (0,*ranks[:5])


def stages(rows):
    # Count distinct desks playing at this instant. Gaps can undercount.
    games = defaultdict(list)
    for r in rows:
        if r['DeskType']=='4':
            games[r['CompetitionId']].append(r)
    result = {}
    for game in games.values():
        ends = {}
        def start(r):
            return int(r['StartTime'])
        for t, batch in groupby(sorted(game, key=start), key=start):
            simultaneous = list(batch)
            for r in simultaneous:
                ends[r['DeskId']] = int(r['EndTime'])
            n = sum(end >= t for end in ends.values())
            for r in simultaneous:
                seats = len(r['base_data']['card'])
                result[r['Id']] = (n, (10 if seats==2 else 8) if n==1 else
                                   6 if n==2 else 4 if n==3 else 2)
    return result


def candidate(r, stage):
    base = r['base_data']
    actions = [a for _,a in sorted(base['opt'].items(),key=lambda x:int(x[0]))]
    if any(int(a['type']) not in COST|{10,17,93,94,96,97} for a in actions):
        return
    boards = [[imp['card'](c) for c in a['card']] for a in actions if a['type']=='94']
    if not boards or boards != [boards[-1][:n] for n in (3,4,5)] or len(boards[-1])!=5:
        return
    bb = next((round(a['bet']*100) for a in actions if a['type']=='19'),0)
    seats = {str(c[0]) for c in base['card']}
    active = seats - {str(a['userId']) for a in actions if a['type']=='10'}
    if not bb or len(active)!=2:
        return
    # A third player contributing after a finalist is all-in can create a side pot.
    all_in = False
    for a in actions:
        if all_in and str(a['userId']) not in active and int(a['type']) in {2,3,5,20}:
            return
        all_in |= int(a['type'])==5
    public = {o['playerId']:o['cards'] for u in active for o in imp['visible_opponent_cards'](r,u)}
    if not public:
        return
    known = boards[-1]+sum(public.values(),[])
    if len(set(known))!=len(known):
        return
    pos = imp['positions'](r)
    street = pot = 0
    paid = Counter()
    committed = Counter()
    decisions = defaultdict(set)
    choices = []
    aggression = {}
    for a in actions:
        code, u, bet = int(a['type']), str(a.get('userId')), round(a['bet']*100)
        if code==94:
            street += 1
            paid.clear()
        if code in {2,3,5,17,20}:
            owed = max(paid.values(),default=0)-paid[u]
            raises = bet>owed
            if raises:
                aggression[street] = u
            if u in public:
                decisions[u].add(street)
                level = strength(public[u]+boards[street-1])[0] if street else 0
                price = min(owed,bet) if owed else 0
                # A short all-in call cannot win the unmatched part of a shove.
                contestable = pot - max(0,owed-price)
                # Salience proxy using only facts available at decision time.
                difficulty = (min(9,round(16*price/max(contestable,1))) +
                              (8 if street and level in (1,2) else 4 if street and level in (0,3) else 0)
                              + (5 if owed else 2 if raises else 0) + street)
                choices.append((difficulty,street,u,contestable,price,bet,code))
        if code in COST:
            pot += bet
            if code!=92:
                paid[u]+=bet
                committed[u]+=bet
    if not choices:
        return
    # Remove any unmatched excess from a covering shove.
    amounts = sorted(committed.values(),reverse=True)
    pot -= amounts[0]-amounts[1]
    four = {u for u in public if len(decisions[u])==4}
    d,s,hero,before,price,bet,code = max((x for x in choices if not four or x[2] in four),
                                         key=lambda x:(x[0],x[1]))
    villain = next(iter(active-{hero}))
    hand, other = public[hero], public.get(villain,[])
    levels = [strength(hand+b) for b in boards]
    changes = sum(a[0]!=b[0] for a,b in zip(levels,levels[1:]))
    twist = bluff = 0
    notes = []
    category = 'Решение'
    if other:
        opp = [strength(other+b) for b in boards]
        lead = [(a>b)-(a<b) for a,b in zip(levels,opp)]
        changes += sum(a!=b for a,b in zip(lead,lead[1:]))
        if lead[2] and lead[2]!=lead[1]:
            winner, loser = (hand,other) if lead[2]>0 else (other,hand)
            deck = DECK-set(winner+loser+boards[1])
            outs = sum(strength(winner+boards[1]+[c])>strength(loser+boards[1]+[c]) for c in deck)
            twist = round(20*(1-outs/len(deck)))
            notes.append(f'На ривере победителю подходило {outs} из {len(deck)} карт для чистой победы.')
            category = 'Разворот на ривере'
        elif lead[2]==0 and lead[1]:
            twist = 10
            category = 'Делёж'
        elif lead[0]*lead[1]<0:
            twist = 12
            category = 'Разворот на тёрне'
        elif min(levels[-1][0],opp[-1][0])>=3 and lead[-1]:
            twist = 7
            category = 'Кулер'
        if 3 in aggression and lead[-1]:
            bettor = aggression[3]
            lost = (bettor==hero)==(lead[-1]<0)
            weak = levels[-1] if bettor==hero else opp[-1]
            if lost and weak[0]<=1 and weak[0]==strength(boards[-1])[0] and len({c[0] for c in public[bettor]+boards[-1]})==7-weak[0]:
                bluff = 15
                category = 'Возможный блеф'
                notes.append('Агрессор проиграл без собственной пары. Мотив ставки неизвестен.')
            elif not lost and min(levels[-1][0],opp[-1][0])<=1 and price and s==3 and hero!=bettor:
                bluff = 8
                category = 'Трудный колл'
        outcome = {1:'Победа героя',0:'Делёж',-1:'Победа соперника'}[lead[-1]]
    else:
        outcome = 'Победа героя · вторая рука закрыта'
    tables, tournament = stage
    size = min(10,round(pot/bb/12))
    peak = max(levels[-1][0],opp[-1][0] if other else 0)
    rare = [0,0,0,1,2,2,3,4,5][peak]
    if category=='Решение' and size==10:
        category = 'Большой банк'
    points = [d,twist,bluff,min(15,5*changes),size,tournament,rare]
    assert all(0<=v<=cap for v,cap in zip(points,LIMITS))
    def fmt(x):
        return str(round(x/bb,2)).replace('.',',').removesuffix(',0')
    prompt = f'Банк {fmt(before)} ББ. '+(f'Для колла нужно {fmt(price)} ББ. Как сыграешь?' if price else 'Можно чекнуть. Ставить?')
    move = {2:'Колл',3:'Рейз',5:'Олл-ин',17:'Чек',20:'Ставка'}[code]
    if code==5 and price==bet:
        move = 'Колл на весь стек'
    if bet:
        move += ' · внесено '+fmt(bet)+' ББ'
    history = []
    for _,phase,actor,bank,cost,amount,action in choices:
        if actor!=hero:
            continue
        label = {2:'Колл',3:'Рейз',5:'Олл-ин',17:'Чек',20:'Ставка'}[action]
        if action==5 and cost==amount:
            label = 'Колл на весь стек'
        history.append([phase,fmt(bank),fmt(cost),label,fmt(amount)])
    return dict(history=history, row=r['_row'],score=sum(points),points=points,category=category,
                tables=tables,players=len(seats),position=pos.get(hero,'UNKNOWN'),
                hole=hand,other=other,board=boards[-1],street=s,prompt=prompt,move=move,
                pot=fmt(pot),four=bool(four),outcome=outcome,notes=notes,
                made=NAMES[levels[-1][0]],opp=NAMES[opp[-1][0]] if other else '')


def rank(rows):
    stages_by_id = stages(rows)
    ranked = []
    for i,r in enumerate(rows):
        if r['PlayType']!='2002' or r['DeskType'] not in ('2','4') or not all(len(c)==4 for c in r['base_data']['card']):
            continue
        r['_row'] = i+1
        item = candidate(r,stages_by_id.get(r['Id'],(0,0)))
        if item:
            ranked.append(item)
    return sorted(ranked,key=lambda x:-x['score'])


def shortlist(ranked, limit=8):
    # First pass takes the best of each story type. Repeat only after a full pass.
    pool = [h for h in ranked if h['four']]
    selected = []
    while pool and len(selected)<limit:
        used = set()
        for h in pool[:]:
            if h['category'] in used:
                continue
            used.add(h['category'])
            selected.append(h)
            pool.remove(h)
            if len(selected)==limit:
                break
    return selected


if __name__=='__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('source',type=Path)
    parser.add_argument('output',type=Path)
    parser.add_argument('--html',type=Path)
    args = parser.parse_args()
    with args.source.open() as f:
        rows = [json.loads(line) for line in f if line.strip()]
    ranked = rank(rows)
    print(len(rows),len(ranked),sum(h['four'] for h in ranked),Counter(h['category'] for h in ranked))
    if args.html:
        data = dict(total=len(rows), four=sum(h['four'] for h in ranked),
                    selected=[h['row'] for h in shortlist(ranked)], hands=ranked)
        template = Path(__file__).with_name('poker21-selection.html').read_text()
        args.html.write_text(template.replace('/*DATA*/',json.dumps(data,ensure_ascii=False).replace('<',r'\u003c')))
    args.output.write_text(json.dumps(ranked,ensure_ascii=False,indent=2))
