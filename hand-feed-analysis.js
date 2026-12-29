// Scenario ranges for each recorded decision, defined before the next card.
// Left of "|" is the tighter set. Right adds hands for the looser scenario.
// Equal weights per legal combination. No observed showdown cards are inputs.
(function (root) {
  const ranges = {
    cashBtnMulti: [
      "AA KK QQ JJ TT 99 88 AK AQ AJs KQs | 77 66 55 44 ATs A5s A4s KJs QJs JTs T9s 98s KQo",
      "AA KK QQ JJ TT 99 88 77 A9s A7s K9s 98s 87s 76s | 66 55 44 33 22 AK AQ AJ AT KQ KJ QJ JT 86s 65s T8s",
      "99 77 A7s 87s 76s A9 K9s TT JJ | QQ 88 66 86s T8s 65s AhKh AhQh KhQh",
      "AA 77 A9 97 | A7s 87s 76s KhQh KhJh QhJh 86s 65s",
    ],
    cashHuLimp: [
      "AA KK QQ JJ TT 99 88 AK AQ AJ AT KQ KJs | 77 66 55 44 33 22 A9 A8 A7 A6 A5 A4 A3 A2 KJ KT K9 QJ QT Q9 JT J9 T9 98s 87s 76s",
      "AA KK QQ JJ TT 77 44 AT KT QT JT T9s 98s | AK AQ AJ KQ KJ QJ A7 88 99 66 55 65s 86s",
      "AA KK QQ JJ TT 88 77 44 J9 96s 65s AT KT 87s | A9 K9 Q9 AdQd AdJd KdQd QdJd 99 76s",
      "AA KK TT 88 77 44 J9 96s 65s KT K9 | AdQd AdJd QdJd A9s Q9s 76s 66",
    ],
    cashHuDeep3Bet: [
      "AA KK QQ JJ TT 99 AK AQ AJs KQs | 88 77 66 55 AT AJ A9s A8s A7s A6s A5s A4s A3s A2s KQ KJ KT K9s K8s K7s QJ QT Q9s JT J9s T9s 98s 87s 76s 65s 54s",
      "AA KK TT 44 AK KQ KJ KT QJ AcQc AcJc | QQ JJ AQ AJ Qc9c 9c8c 8c7c A5s Q9s",
      "AA KK TT 44 AK KQ KJ KT QQ JJ AcQc AcJc | QJ AQ AJ 99 88 9c8c 8c7c Qc9c",
      "KK AK KQ KJ KT TT 44 K9s | QJ AcQc AcJc 9c8c 8c7c AQs AJs",
    ],
    cashBbShort: [
      "AA KK QQ JJ TT 99 AK AQ AJ KQ | 88 77 66 55 44 33 22 AT A9 A8 A7 A6 A5 A4 A3 A2 KJ KT K9 QJ QT JT T9 98 87 76",
      "AA AK AQ KQ KJ QJ JT T9 99 | A9 K8 Q8 J8 T8 98 87 76 88 77 66 55 AT AJ A5",
      "AK AQ KQ KJ QJ JT T9 99 44 | A9 K8 Q8 J8 T8 98 87 76 88 77 66 55 AT AJ A5",
      "AT KT QT JT T9 T8 KQ QJ KJ | J8 J7 J6 J5 J3 98 87 A9 66 55",
    ],
    mttThreeTables: [
      "AA KK QQ JJ TT AK AQ | 99 88 77 AJ ATs A5s KQ KJs QJs JTs",
      "AA KK QQ JJ AK AQ 66 | TT 99 88 77 AT A9s A8s A5s KQ KJs QJs",
      "AK AQ A9s 99 66 KK QQ | JJ TT 88 AT A8s A5s KQ KcJc QcJc",
      "AK AQ A9s A6s 99 66 55 | ATs A8s KK QQ KcQc KcJc QcJc",
    ],
    mttTwoTables: [
      "AA KK QQ JJ TT 99 88 AK AQ AJ KQ | 77 66 55 AT A9 A8 A5 A4 KJ KT QJ QT JT T9s 98s 87s",
      "AA KK QQ JJ TT 99 88 44 A9 K9 98 JT | AK AQ KQ QJ T7s 76s 65s A8 87s",
      "AA KK QQ JJ TT 99 88 44 QJ 76s T9 98 AT | AQ AJ KJ 87s AhKh AhQh KhQh 65s",
      "TT 99 88 44 QJ 76s T9 98 AT | AJ KJ AQ AhKh KhQh A7s",
    ],
    mttFinalFive: [
      "AA KK QQ JJ TT AK AQ | 99 88 AJ ATs A5s A4s KQ KJs QJs JTs",
      "AA KK QQ AK AQ JT AJ | AT KJ KQ QJ JJ TT AdKs Jd9d",
      "AA KK QQ AK AQ JT AJ | AT KJ KQ QJ JJ TT JsTs Jd9d",
      "AA KK QQ AK AQ AJ JT | KJ KQ JJ TT Jd9d Js9s",
    ],
    mttHu3Bet: [
      "AA KK QQ JJ TT 99 88 AK AQ AJ AT KQ | 77 66 55 44 33 A9 A8 A7 A6 A5 A4 A3 A2 KJ KT K9 QJ QT JT J9s T9s 98s 87s 76s",
      "AA KK QQ JJ TT 99 KQ Q8s 87s AJ KJ | AQ AK AT K9 QJ QT J8s Ah5h Kh7h",
      "AA KK QQ JJ TT 99 AQ KQ KJ KT Q8s 87s | AJ AT A9 JT T9 Ah5h Kh7h",
      "AhKh AhJh KhJh Ah8h Jh8h Ah7h Kh7h AQ AK | AJ AT A9 A8 KQ KJ KT JJ TT 99 87s",
    ],
  };
  const ranks = "23456789TJQKA",
    suits = "♣♦♥♠";
  function id(card) {
    if (!/^[2-9TJQKA][♣♦♥♠]$/.test(card)) throw Error("Invalid card: " + card);
    return suits.indexOf(card[1]) * 13 + ranks.indexOf(card[0]);
  }
  function straight(mask) {
    for (let r = 12; r >= 4; r--) if (((mask >> (r - 4)) & 31) === 31) return r;
    return (mask & 4111) === 4111 ? 3 : -1;
  }
  function rank(cards) {
    const counts = new Uint8Array(13),
      flush = [0, 0, 0, 0];
    let mask = 0;
    for (const c of cards) {
      const r = c % 13;
      counts[r]++;
      mask |= 1 << r;
      flush[Math.floor(c / 13)] |= 1 << r;
    }
    const pack = (kind, a = 0, b = 0, c = 0, d = 0, e = 0) =>
      ((((kind * 15 + a) * 15 + b) * 15 + c) * 15 + d) * 15 + e;
    let flushScore = 0;
    for (const m of flush) {
      if (!m) continue;
      const high = straight(m);
      if (high >= 0) return pack(8, high);
      const top = [];
      for (let i = 12; i >= 0 && top.length < 5; i--)
        if (m & (1 << i)) top.push(i);
      if (top.length === 5) flushScore = pack(5, ...top);
    }
    const pairs = [],
      all = [];
    let trip = -1,
      quad = -1;
    for (let r = 12; r >= 0; r--) {
      if (counts[r]) all.push(r);
      if (counts[r] >= 2) pairs.push(r);
      if (counts[r] === 3 && trip < 0) trip = r;
      if (counts[r] === 4) quad = r;
    }
    if (quad >= 0)
      return pack(
        7,
        quad,
        all.find((r) => r !== quad)
      );
    if (trip >= 0 && pairs.length > 1)
      return pack(
        6,
        trip,
        pairs.find((r) => r !== trip)
      );
    if (flushScore) return flushScore;
    const high = straight(mask);
    if (high >= 0) return pack(4, high);
    if (trip >= 0)
      return pack(3, trip, ...all.filter((r) => r !== trip).slice(0, 2));
    if (pairs.length >= 2)
      return pack(
        2,
        pairs[0],
        pairs[1],
        all.find((r) => !pairs.slice(0, 2).includes(r))
      );
    if (pairs.length)
      return pack(
        1,
        pairs[0],
        ...all.filter((r) => r !== pairs[0]).slice(0, 3)
      );
    return pack(0, ...all.slice(0, 5));
  }
  // Both card orders represent the same hand, including pairs with explicit suits.
  function token(t) {
    if (/^[2-9TJQKA][cdhs][2-9TJQKA][cdhs]$/.test(t)) {
      const a = t.slice(0,2), b = t.slice(2);
      if (a !== b) return a < b ? a+b : b+a;
    } else if (/^[2-9TJQKA]{2}[so]?$/.test(t) && !(t[0] === t[1] && t.length === 3)) {
      return ranks.indexOf(t[0]) < ranks.indexOf(t[1]) ? t[1]+t[0]+t.slice(2) : t;
    }
    throw Error("Invalid range token: " + t);
  }
  function combos(text, deck) {
    const tokens = new Set(text.trim().split(/\s+/).map(token)),
      out = [];
    for (const a of deck)
      for (const b of deck) {
        if (a >= b) continue;
        const [x, y] = a % 13 >= b % 13 ? [a, b] : [b, a],
          base = ranks[x % 13] + ranks[y % 13];
        const exact =
          ranks[x % 13] +
          "cdhs"[Math.floor(x / 13)] +
          ranks[y % 13] +
          "cdhs"[Math.floor(y / 13)];
        if (
          tokens.has(base) ||
          tokens.has(token(exact)) ||
          tokens.has(
            base + (Math.floor(x / 13) === Math.floor(y / 13) ? "s" : "o")
          )
        )
          out.push([x, y]);
      }
    return out;
  }
  // On an overbet, marginal combinations drop out first. Estimate strength
  // from that combination's equity across all runouts, never the recorded board.
  function moments(hands) {
    let light = 0, lightShare = 0;
    for (const h of hands) {
      const q = h.wins + h.ties/2;
      const weight = Math.max(0,Math.min(1,(q-.25)*2));
      light += weight;
      lightShare += weight*q;
    }
    return {light:light/(hands.length||1),lightShare:lightShare/(hands.length||1)};
  }
  function equity(hero, board, opponents, text) {
    const deck = Array.from({ length: 52 }, (_, i) => i).filter(
      (i) => !hero.includes(i) && !board.includes(i)
    );
    const pool = combos(text, deck);
    let total = 0,
      share = 0,
      wins = 0,
      ties = 0,
      seed = 731;
    const random = (n) => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return Math.floor((seed / 4294967296) * n);
    };
    function score(hands, run) {
      const mine = rank(hero.concat(run));
      let split = 1;
      total++;
      for (const hand of hands) {
        const theirs = rank(hand.concat(run));
        if (theirs > mine) return;
        if (theirs === mine) split++;
      }
      share += 1 / split;
      if (split === 1) wins++;
      else ties++;
    }
    const hands = [];
    const exact = opponents === 1 && board.length >= 3;
    if (exact) {
      // Reuse the hero's rank for every opposing hand on the same runout.
      const runouts = [];
      const add = (a, b) => {
        const run = a == null ? board : b == null ? board.concat(a) : board.concat(a,b);
        runouts.push({a,b,run,mine:rank(hero.concat(run))});
      };
      if (board.length === 5) add();
      else if (board.length === 4) deck.forEach(c => add(c));
      else for (const a of deck) for (const b of deck) if (a < b) add(a,b);
      for (const hand of pool) {
        const w = wins, t = ties, n = total;
        for (const {a,b,run,mine} of runouts) {
          if (hand.includes(a) || hand.includes(b)) continue;
          const theirs = rank(hand.concat(run));
          total++;
          if (mine > theirs) wins++;
          else if (mine === theirs) ties++;
        }
        hands.push({key:hand.join("-"),wins:(wins-w)/(total-n),ties:(ties-t)/(total-n)});
      }
      share = wins + ties / 2;
    } else {
      for (let trial = 0; trial < 80000 && total < 10000; trial++) {
        const used = new Set(),
          hands = [];
        for (let i = 0; i < opponents; i++) {
          const pair = pool[random(pool.length)];
          if (!pair || pair.some((c) => used.has(c))) break;
          hands.push(pair);
          used.add(pair[0]);
          used.add(pair[1]);
        }
        if (hands.length !== opponents) continue;
        const run = board.slice();
        while (run.length < 5) {
          const c = deck[random(deck.length)];
          if (!used.has(c)) {
            used.add(c);
            run.push(c);
          }
        }
        score(hands, run);
      }
    }
    if (!total) throw Error("Empty range");
    return {
      value: share / total,
      ...moments(hands), hands, combos: pool.length,
      exact,
      total,
      wins: wins / total,
      ties: ties / total,
      text,
    };
  }
  // Expected payout for one seat by conditioning on each possible finishing order.
  function icm(stacks, payouts) {
    const memo = new Map();
    function place(mask, depth) {
      if (depth >= payouts.length) return 0;
      if (memo.has(mask)) return memo.get(mask);
      let sum = 0,
        ev = 0;
      for (let i = 0; i < stacks.length; i++)
        if (mask & (1 << i)) sum += stacks[i];
      if (!sum) return payouts[depth] || 0;
      for (let i = 0; i < stacks.length; i++)
        if (mask & (1 << i) && stacks[i] > 0)
          ev +=
            (stacks[i] / sum) *
            (i === 0 ? payouts[depth] : place(mask ^ (1 << i), depth + 1));
      memo.set(mask, ev);
      return ev;
    }
    return place((1 << stacks.length) - 1, 0);
  }
  function icmCall(snapshot) {
    const { stacks, payouts, call, pot, opponent } = snapshot;
    if (
      !Array.isArray(payouts) ||
      !snapshot.complete ||
      stacks.length > 10 ||
      payouts.length !== stacks.length ||
      !payouts.every(
        (v, i) => Number.isFinite(v) && v >= 0 && (!i || v <= payouts[i - 1])
      ) ||
      !call ||
      !snapshot.allin ||
      snapshot.active !== 2
    )
      return null;
    const result = (f) => {
      const chips = stacks.slice();
      chips[0] -= call;
      chips[0] += f * (pot + call);
      chips[opponent] += (1 - f) * (pot + call);
      return icm(chips, payouts);
    };
    const fold = stacks.slice();
    fold[opponent] += pot;
    const win = result(1),
      lose = result(0),
      tie = result(0.5);
    return { fold: icm(fold, payouts), win, lose, tie };
  }
  const cache = new Map();
  // River only. Enumerate legal pairs of holdings for the bettor and the
  // checked player. The latter's response is conditional, never read from the log.
  function riverBranches(s, core, extra) {
    const {fold, call} = s.riverBehind;
    const board = s.board.map(id), hero = s.hero.split(" ").map(id);
    const deck = Array.from({length:52},(_,i)=>i).filter(i=>!board.includes(i)&&!hero.includes(i));
    const mine = rank(hero.concat(board));
    const pool = text => combos(text,deck).map(cards=>({cards,value:rank(cards.concat(board))}));
    const base = pool(core), additions = pool(extra);
    const results = [fold,call].map((text,index)=>{
      const behind = pool(text);
      const pot = s.pot + s.call*(1+index);
      return [base,additions].map(group=>{
        let total=0, share=0;
        for (const a of group) for (const b of behind) {
          if (a.cards.some(card=>b.cards.includes(card))) continue;
          total++;
          if (a.value>mine || index && b.value>mine) continue;
          share += 1/(1+Number(a.value===mine)+Number(index && b.value===mine));
        }
        if (!total) throw Error("Empty river branch");
        return {total,net:share*pot-total*s.call};
      });
    });
    return [.8,.4,0].map(weight=>{
      const ev = results.map(([a,b])=>weight*a.net/a.total+(1-weight)*(a.net+b.net)/(a.total+b.total));
      return {foldEV:ev[0],callEV:ev[1]};
    });
  }
  function analyze(snapshot) {
    const { hero, phase, board, active } = snapshot;
    const parts = (snapshot.ranges ?? ranges[snapshot.profile]?.[phase] ?? "").split("|").map(t=>t.trim());
    const [tight, extra] = parts;
    if (!tight || !extra || parts.length !== 2) throw Error("Expected core | additional hands");
    const key = [snapshot.profile, hero, board, active, phase, tight, extra].join(":");
    if (!cache.has(key)) {
      const hole = hero.split(" ").map(id), publicCards = board.map(id);
      if (hole.length !== 2 || ![0,3,4,5].includes(board.length) ||
          new Set([...hole, ...publicCards]).size !== hole.length + board.length ||
          !Number.isInteger(active) || active < 2) throw Error("Invalid public hand state");
      const scenarios = [tight, tight + " " + extra].map(t=>equity(hole, publicCards, active-1, t));
      if (scenarios[0].combos === scenarios[1].combos) throw Error("Additional range contains no legal combinations");
      cache.set(key, scenarios);
    }
    // In heads-up play the second prize is guaranteed. Only the gap is at stake.
    const headsUp = snapshot.mode === "mtt" && snapshot.complete &&
      snapshot.stacks.length === 2 && snapshot.payouts == null;
    return {
      scenarios: cache.get(key),
      headsUp,
      icm: snapshot.mode === "mtt" ? icmCall(headsUp ? {...snapshot,payouts:[1,0]} : snapshot) : null,
    };
  }
  // One decision, then showdown. The wider range contains the tight core.
  // Above pot, both groups can fold marginal combinations.
  // Mixing unconditional EVs keeps the remaining range consistent with folds.
  function compare(snapshot, decision, analysis, foldExtra = null, pressure = .75) {
    const { pot, call, active, phase, behind } = snapshot;
    const { scenarios, icm: prizes } = analysis;
    const result = { scenarios, rows: [], icmDelta: null };
    if (active !== 2) return result;
    const [tight, wide] = scenarios;
    const core = tight.combos / wide.combos;

    const passive = scenarios.map(s => s.value * (pot + call) - call);
    result.price = call / (pot + call);

    if (call) result.rows.push({ label: "Пас", ev: 0 });
    result.rows.push({ label: call ? "Колл" : "Чек", ev: passive[1] });
    result.passive = passive;
    if (prizes) result.icmDelta = scenarios.map(s =>
      s.wins * prizes.win + s.ties * prizes.tie +
      (1 - s.wins - s.ties) * prizes.lose - prizes.fold);
    if (!decision.max || snapshot.allin || behind <= 0) return result;
    const { paid, high, min, max, size, raise } = decision;
    const sizes = new Set([min, size]);
    const base = pot + call;
    for (const fraction of [1/3, 0.5, 0.75, 1]) {
      sizes.add(Math.round(high + base * fraction));
    }
    if (!phase) sizes.add(3 * high);
    if (max - high <= 2 * base) sizes.add(max);
    const baseline = Math.max(0, passive[1]);
    function bet(target) {
      const risk = target - paid;
      const extra = target - high;
      const finalPot = pot + risk + extra;
      const over = Math.max(0, extra/base-1);
      const retreat = 1 - 1/(1+over*(2+over)*.75/pressure);
      const adjust = group => retreat * ((group.light||0)*(pot+risk) - (group.lightShare||0)*finalPot);
      const lowFoldEV = wide.value * finalPot - risk + adjust(wide);
      const highFoldEV = (1 - core) * pot + core * (tight.value * finalPot - risk + adjust(tight));
      // Training assumption: at 3/4 pot half of the extra combinations
      // fold. This is a sensitivity model, not an observed player frequency.
      const mix = foldExtra == null ? extra / (extra + pressure * base) :
        Math.max(0, Math.min(1, foldExtra));
      const ev = lowFoldEV + mix * (highFoldEV - lowFoldEV);
      const minFold = retreat*(wide.light||0);
      const maxFold = 1-core + core*retreat*(tight.light||0);
      return { minFold, fold: minFold + mix*(maxFold-minFold), mix,
        label: raise ? "Рейз до" : "Ставка", target, ev,
        minCall: lowFoldEV >= baseline && highFoldEV < baseline
          ? 1-minFold-(maxFold-minFold)*(baseline-lowFoldEV)/(highFoldEV-lowFoldEV) : null,
        // Minimum overall fold frequency to outperform the best passive action.
        threshold: lowFoldEV >= baseline ? 0 : highFoldEV < baseline ? null :
          minFold + (maxFold-minFold) * (baseline - lowFoldEV) / (highFoldEV - lowFoldEV),
      };
    }
    for (const target of [...sizes].filter(t => Number.isSafeInteger(t) && t >= min && t <= max).sort((a,b) => a-b))
      result.rows.push(bet(target));
    result.bet = bet;
    result.fold = bet(size ?? min).fold;
    return result;
  }

  // All ways of entering the same displayed BB amount share a chip value.
  // Keep the exact min, effective stack and recommended limits at their edges.
  const cents = (chips, bb) => Math.round(chips * 100 / bb);
  function sizing(s, d, rule) {
    if (!d.max) return {size: n=>n};
    const upper = Math.min(d.max, Math.max(d.min, d.high + s.pot + s.call));
    const r = rule.range;
    const anchors = new Map();
    for (const n of [r?.min,r?.max,r?.preferredMin,r?.preferredMax,upper,d.min,d.max])
      if (Number.isSafeInteger(n)) anchors.set(cents(n,s.bb), n);
    const from = tick => anchors.get(tick) ?? Math.round(tick*s.bb/100);
    return {upper, from, size: n => n == null ? null : from(cents(n,s.bb))};
  }
  // Score differences continuously. A one-chip change at a teaching limit
  // must not turn a good decision into a mistake.
  function curve(x, knots) {
    for (let i=1;i<knots.length;i++) {
      const [end,b] = knots[i], [start,a] = knots[i-1];
      if (x <= end) return a + (b-a)*Math.max(0,x-start)/(end-start);
    }
    return knots.at(-1)[1];
  }
  const lossScale = [[0,100],[.04,90],[.1,65],[.22,46],[.28,30],[.32,30],[.55,0]];

  const profiles = [
    {name:"Осторожный", tight:.65, pressure:.45},
    {name:"Стандартный", tight:0, pressure:.75},
    {name:"Агрессивный", tight:0, pressure:1.15},
  ];
  const average = xs => (xs[0]+2*xs[1]+xs[2])/4;
  const plans = new WeakMap();
  function prepare(s,d,rule) {
    const model = analyze(s);
    const [tight,wide] = model.scenarios;
    const modeled = s.phase > 0 && s.active === 2;
    const {sizedBit,range} = rule;
    const primary = rule.tiers.indexOf(0);
    const sizes = sizing(s,d,rule);
    const reference = primary === sizedBit
      ? sizes.size(Math.round((range.preferredMin + range.preferredMax)/2)) : null;
    const usePrizes = modeled && model.icm && !model.headsUp && model.icm.win > model.icm.lose;
    const scenario = (tight,wide,profile,i) => {
      const share = tight.combos/wide.combos;
      const weight = s.active !== 2 ? [.8,.4,0][i] :
        i === 2 ? -share/(2-share) : profile.tight;
      const mix = k => Math.max(0,Math.min(1,tight[k]*weight + wide[k]*(1-weight)));
      const equity = mix("value");
      const item = {name:profile.name,equity};
      if (!modeled) return item;
      const core = weight + (1-weight)*share;
      const view = compare(s,d,{scenarios:[tight,{value:equity,combos:tight.combos/core,light:mix("light"),lightShare:mix("lightShare")}]},null,profile.pressure);
      const passive = view.rows.filter(r=>r.target == null);
      const choice = (bit,size) => bit === sizedBit ? view.bet(size) : passive[bit];
      const prizes = model.icm;
      if (prizes) {
        const wins = mix("wins"), ties = mix("ties");
        item.icmDelta = wins*prizes.win + ties*prizes.tie + (1-wins-ties)*prizes.lose - prizes.fold;
      }
      // Normalize ICM differences to the chip scale for grading only. Keep
      // chip EV and prize EV separate in the interface.
      const value = row => usePrizes && row.label === "Колл"
        ? item.icmDelta * (s.pot+s.call)/(prizes.win-prizes.lose) : row.ev;
      const base = choice(primary,reference);
      return {...item,choice,value,base,best:base,byAction:[],passive:view.passive[1]};
    };
    const cases = profiles.map((p,i)=>scenario(tight,wide,p,i));
    if (s.riverBehind) {
      const branches = riverBranches(s,...s.ranges.split("|"));
      cases.forEach((c,i)=>Object.assign(c,branches[i]));
    }
    let recommended = primary, target = reference;
    if (modeled) {
      // Optimize one identical, playable move in all three profiles, with the
      // standard scenario weighted twice. Prefer the authored line in close
      // calls only if no other move beats it in every profile.
      let bestScore = -Infinity, dominated = false;
      const original = cases.map(c=>c.value(c.base));
      const consider = (bit,n) => {
        const values = cases.map(c=>{
          const move = c.choice(bit,n);
          const v = c.value(move);
          if (!c.byAction.length || v > c.value(c.best)) c.best = move;
          if (!c.byAction[bit] || v > c.value(c.byAction[bit])) c.byAction[bit] = move;
          return v;
        });
        if (values.every((v,i)=>v>original[i]+1e-8)) dominated = true;
        const score = average(values);
        if (score > bestScore) {
          bestScore = score;
          recommended = bit;
          target = n;
        }
      };
      for (let bit=0;bit<d.options.length;bit++) {
        if (bit !== sizedBit) consider(bit,null);
        else {
          const last = cents(d.max,s.bb);
          for (let tick=cents(d.min,s.bb);tick<=last;tick++) {
            const n = sizes.from(tick);
            if (n>=d.min && n<=d.max) consider(bit,n);
          }
        }
      }
      if (!dominated && bestScore-average(original) <= .05*s.pot) {
        recommended = primary;
        target = reference;
      }
      for (const c of cases) {
        const move = c.choice(recommended,target);
        c.recommendedEv = move.ev;
        c.benchmark = c.value(move);
      }
    }
    const revised = recommended !== primary || target !== reference;
    const band = target == null ? null : !revised
      ? [sizes.size(range.preferredMin),sizes.size(range.preferredMax)] : [target,target];
    const spread = modeled && cases.some(c=>c.value(c.best)-c.benchmark > .01*s.pot);
    // Check whether removing a single legal combination changes the best
    // action among each profile's candidate moves. Reweight both nested sets.
    let sensitive = false, close = false;
    if (modeled) {
      const coreKeys = new Set(tight.hands.map(h=>h.key));
      const omit = (group,h) => {
        const n = group.combos;
        const one = {...moments([h]),...h,value:h.wins+h.ties/2};
        const less = {combos:n-1};
        for (const k of ["light","lightShare","value","wins","ties"])
          less[k] = (group[k]*n-one[k])/(n-1);
        return less;
      };
      close = cases.some(c=>c.byAction.some(m=>m!==c.best && c.value(c.best)-c.value(m)<.02*s.pot));
      sensitive = wide.hands.some(h=>{
        const core = coreKeys.has(h.key);
        if (core ? tight.combos===1 : tight.combos+1===wide.combos) return true;
        const t = core ? omit(tight,h) : tight, w = omit(wide,h);
        return cases.some((c,i)=>{
          const test = scenario(t,w,profiles[i],i);
          const values = c.byAction.map((m,b)=>test.value(test.choice(b,m.target)));
          return Math.max(...values)-values[c.byAction.indexOf(c.best)]>1e-7;
        });
      });
    }
    const different = modeled && cases.some(c=>c.best.label!==cases[1].best.label);
    const borderline = sensitive || close && !different;
    const advice = revised ? d.options[recommended] + (target == null ? "" : (d.raise ? " до " : " ") +
      (target/s.bb).toLocaleString("ru-RU",{maximumFractionDigits:2})+" ББ") + "." : rule.advice;
    return {cases,sizes,modeled,sensitive,borderline,recommended,target,revised,band,spread:spread||different,advice,usePrizes:!!usePrizes,
      combos:[tight.combos,wide.combos],headsUp:model.headsUp};
  }
  function evaluate(s, decision, rule, answer) {
    let plan = plans.get(s);
    // Catalog snapshots, decisions and rules are immutable. Alternate ranges
    // supplied for a training experiment receive an independent plan.
    if (!plan || plan.d !== decision || plan.rule !== rule || plan.ranges !== s.ranges) {
      plan = {...prepare(s,decision,rule), d:decision, rule, ranges:s.ranges};
      plans.set(s,plan);
    }
    const {sizes,modeled,recommended,target,revised,band,spread,usePrizes,combos,headsUp} = plan;
    const {upper} = sizes, {bit} = answer;
    const sized = bit === rule.sizedBit;
    const size = sized ? sizes.size(answer.size) : null;
    const same = bit === recommended;
    const distance = same && sized ? Math.max(0,band[0]-size,size-band[1]) : 0;
    const within = same && distance === 0;
    const cases = plan.cases.map(c=>{
      if (!modeled) return {...c};
      const {choice,value,byAction,...item} = c;
      const chosen = choice(bit,size);
      const loss = Math.max(0,value(c.best)-value(chosen));
      const gap = c.benchmark-value(chosen);
      // Do not jump at a boundary of a full-credit interval.
      const edgeLoss = same && sized && distance
        ? c.benchmark-value(choice(bit,size<band[0]?band[0]:band[1])) : 0;
      return {...item,chosen,loss,gap,edgeLoss,fold:chosen.fold};
    });
    let points, gap = 0, supported = false, basePoints, nearest;
    if (modeled) {
      gap = average(cases.map(c=>c.gap))/s.pot;
      const edge = average(cases.map(c=>c.edgeLoss))/s.pot;
      const score = curve(Math.max(0,gap-Math.max(0,edge)),lossScale);
      basePoints = Math.round(score);
      // A defensible read deserves partial credit, even when it differs
      // sharply from the standard scenario. Fade that credit smoothly.
      const credits = cases.map(c=>curve(c.loss/s.pot,[[0,75],[.05,65],[.15,0]]) *
        (sized ? Math.max(0,Math.min(1,-c.gap/(.04*s.pot))) : Number(c.gap < -1e-8*s.pot)));
      const bestCredit = Math.max(...credits);
      const alternative = Math.min(bestCredit,curve(gap,[[0,75],[.1,65]]));
      nearest = cases[credits.indexOf(bestCredit)].name;
      // Credit a read only if it actually improves on the recommendation.
      supported = !within && Math.round(alternative)>basePoints;
      points = Math.round(Math.max(score,alternative));
    } else {
      points = rule.contextGrade({bit,size});
      if (!s.riverBehind && decision.options[bit] === "Колл" && points < 100) {
        const price = s.call/(s.pot+s.call);
        if (points === 65 && cases.every(c=>c.equity > price+.10)) points = 85;
        else if (points === 85 && cases.every(c=>c.equity < price-.10)) points = 65;
      }
    }
    // Explicit coaching credit for inducing a later bluff, outside one-street EV.
    const delayedCredit = modeled && rule.delayedCheck && s.phase<3 && !s.call &&
      decision.options[bit]==="Чек" && !within && points<65 && rule.tiers[bit]<=2;
    if (delayedCredit) points = 65;
    points = within ? 100 : Math.min(same ? 99 : 95,points);
    const standard = cases[1];
    return {...rule,delayedCredit,advice:plan.advice,reason:revised?"":rule.reason,source:modeled?"hybrid":"coach",cases,points,spread,combos,
      borderline:plan.borderline,sensitive:plan.sensitive,supported,basePoints,nearest,gap,headsUp,usePrizes,band,size,within,
      recommended,target,revised,allowed:!sized||size<=decision.max,upper,
      chosen:standard.chosen,best:standard.best};
  }
  root.handFeedAnalysis = {analyze,evaluate,compare,rank,icm,icmCall,sizing};
})(typeof window === "undefined" ? module.exports : window);
