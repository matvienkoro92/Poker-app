"use strict";

const {ACTIVE_XP, readActivity} = require("./poker21-activity");

function requirement(prize) {
  const text = String(prize || "").trim();
  const match = text.match(/(\d{1,3}(?:\s\d{3})+|\d+)(?:[.,]\d+)?\s*(?:₽|р(?:уб(?:лей|ля|ль)?)?\.?(?![а-яё]))/iu);
  const amount = match ? Number(match[1].replace(/\s/g,"")) : /^\d+$/.test(text) ? Number(text) : 0;
  return amount >= 500 ? ACTIVE_XP : 0;
}

async function checkActivity(raffle, tickets, accountId, id, pipeline) {
  // A shared draw can award any prize. Separate ticket pools are checked individually.
  if (raffle.activityMode === "off") return null;
  const threshold = raffle.activityMode === "required" ? () => ACTIVE_XP : requirement;
  const groups = (raffle.groups || []).filter(g=>Number(g.count)>0);
  const needs = tickets.length ? tickets.map(t=>threshold(t.prize)) :
    [Math.max(0,...groups.map(g=>threshold(g.prize)),...(!groups.length ? [threshold(raffle.prize)] : []))];
  const required = Math.min(...needs);
  if (!Math.max(...needs)) return null;
  const activity = id ? await readActivity(accountId,id,pipeline) :
    {at:null,stale:true,xp30:null};
  // Grace applies only to a successful fresh sync with incomplete history below the target.
  const pending = !activity.stale && activity.active == null;
  // Explicit active-only draws always require proof. Keep grace for legacy auto rules.
  const allowed = n=>!n || (!activity.stale && (activity.active === true ||
    (pending && raffle.activityMode !== "required")));
  return {...activity,required,pending,ok:allowed(required),
    thresholds:[...new Set(needs)].sort((a,b)=>a-b),
    eligible:tickets.filter((t,i)=>allowed(needs[i]))};
}
module.exports = {requirement,checkActivity};
