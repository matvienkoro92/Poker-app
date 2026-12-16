'use strict';
const { actions, stages } = require('./club-insights');
const valid = (x) => /^ID\d{6}$/.test(x);
function compact(events) {
  const groups = new Map();
  for (const e of events) {
    const k = JSON.stringify([
      e.type,
      e.source,
      e.account,
      e.name,
      e.mode,
      e.value,
      e.person,
      e.installation,
    ]);
    const previous = groups.get(k);
    if (previous) previous.n++;
    else groups.set(k, { ...e, n: 1 });
  }
  return Array.from(groups.values());
}
function activity(days, span, source, canonical, fullSince) {
  const all = days.map(([day, list]) => {
    const active = new Set(),
      joined = new Set(),
      events = [];
    for (const e of list) {
      if (!valid(e.account)) continue;
      const id = canonical(e.account);
      if (e.type === 'registration_completed') joined.add(id);
      if (['activity', 'visit', 'registration_completed', 'login'].includes(e.type)) active.add(id);
      if (e.type === 'activity' && (source === 'all' || source === e.source)) events.push([id, e]);
    }
    return { day, active, joined, events };
  });
  const full = (d) => !!fullSince && d.day >= fullSince;
  const windowCount = (n) => {
    const rows = all.slice(-n);
    return rows.length === n && rows.every(full) ? new Set(rows.flatMap((x) => [...x.active])).size : null;
  };
  const retention = [1, 7, 30].map((delay) => {
    let base = 0,
      returned = 0;
    // Last span mature cohorts. Today's incomplete day is never the return date.
    const end = all.length - 1 - delay;
    for (let i = Math.max(0, end - span); i < end; i++) {
      if (!full(all[i])) continue;
      for (const id of all[i].joined) {
        base++;
        if (all[i + delay].active.has(id)) returned++;
      }
    }
    return { delay, base, returned: base ? returned : null };
  });
  const current = all.slice(-span).filter(full),
    frequency = new Map(),
    metrics = new Map();
  for (const row of current) {
    for (const id of row.active) frequency.set(id, (frequency.get(id) || 0) + 1);
    for (const [id, e] of row.events) {
      if (!metrics.has(e.name))
        metrics.set(e.name, { all: new Set(), manual: new Set(), auto: new Set(), unknown: new Set() });
      const m = metrics.get(e.name);
      m.all.add(id);
      m[['auto', 'manual'].includes(e.mode) ? e.mode : 'unknown'].add(id);
    }
  }
  function counts(name) {
    const m = metrics.get(name);
    return Object.fromEntries(
      ['all', 'manual', 'auto', 'unknown'].map((k) => [k, current.length ? m?.[k].size || 0 : null])
    );
  }
  const sections = [...metrics.keys()]
    .filter((x) => /^section:[a-z0-9-]{1,64}$/.test(x))
    .map((name) => ({ name: name.slice(8), ...counts(name) }))
    .sort((a, b) => b.all - a.all);
  const bins = [
    [1, 1],
    [2, 3],
    [4, 7],
    [8, 14],
    [15, 21],
    [22, 30],
  ]
    .filter(([min]) => min <= current.length)
    .map(([min, max]) => ({
      min,
      max: Math.min(max, current.length),
      count: [...frequency.values()].filter((x) => x >= min && x <= max).length,
    }));
  return {
    coverage: current.length,
    dau: windowCount(1),
    wau: windowCount(7),
    mau: windowCount(30),
    retention,
    bins,
    sections,
    actions: Object.fromEntries([...actions].map((k) => [k, counts(k)])),
    tour: stages.map((stage) => ({
      stage,
      ...Object.fromEntries(['seen', 'done', 'skip'].map((k) => [k, counts('tour_' + k + '_' + stage).all])),
    })),
  };
}
module.exports = { compact, activity };
