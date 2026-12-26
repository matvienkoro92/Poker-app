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
  function combos(text, deck) {
    const tokens = new Set(text.split(/\s+/)),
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
          tokens.has(exact) ||
          tokens.has(
            base + (Math.floor(x / 13) === Math.floor(y / 13) ? "s" : "o")
          )
        )
          out.push([x, y]);
      }
    return out;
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
    const exact = opponents === 1 && board.length >= 4;
    if (exact) {
      for (const hand of pool) {
        if (board.length === 5) score([hand], board);
        else
          for (const c of deck)
            if (!hand.includes(c)) score([hand], board.concat(c));
      }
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
      combos: pool.length,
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
      !payouts ||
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
  function analyze(snapshot) {
    const { hero, phase, board, active } = snapshot;
    const [tight, extra] = (
      snapshot.ranges || ranges[snapshot.profile][phase]
    ).split(" | ");
    const key = [snapshot.profile, hero, board, active, phase].join(":");
    if (!cache.has(key))
      cache.set(
        key,
        [tight, tight + " " + extra].map((t) =>
          equity(hero.split(" ").map(id), board.map(id), active - 1, t)
        )
      );
    return {
      scenarios: cache.get(key),
      icm: snapshot.mode === "mtt" ? icmCall(snapshot) : null,
    };
  }
  root.handFeedAnalysis = { analyze, rank, icm, icmCall };
})(typeof window === "undefined" ? module.exports : window);
