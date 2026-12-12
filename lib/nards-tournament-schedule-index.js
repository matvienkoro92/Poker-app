'use strict';

// Preserve the ordering and 100-record window of the tournament list.
// Old tournaments acquire a compact schedule record on their first lookup.
const readSchedule = `
local ids = redis.call('ZREVRANGE', KEYS[1], 0, 99)
if #ids == 0 then return {} end
local keys = {}
for i,id in ipairs(ids) do keys[i] = ARGV[1] .. 'schedule:' .. id end
local rows = redis.call('MGET', unpack(keys))
local result = {}
for i,id in ipairs(ids) do
  local row = rows[i]
  if not row then
    local source = ARGV[1] .. id
    local raw = redis.call('GET', source)
    if raw then
      local t = cjson.decode(raw)
      local recurring = type(t.recurring) == 'table' and {key=t.recurring.key} or nil
      local notice = type(t.notices) == 'table' and t.notices.start or nil
      local start = type(notice) == 'table' and {sent=notice.sent,sentAt=notice.sentAt} or nil
      row = cjson.encode({title=t.title,startsAt=t.startsAt,startedAt=t.startedAt,
        status=t.status,recurring=recurring,notices=start and {start=start} or nil})
      local ttl = redis.call('PTTL', source)
      if ttl > 0 then redis.call('SET', keys[i], row, 'PX', ttl)
      elseif ttl == -1 then redis.call('SET', keys[i], row) end
    end
  end
  if row then table.insert(result, row) end
end
return result`;

function scheduleRow(t) {
  const start = t.notices?.start;
  return JSON.stringify({title:t.title, startsAt:t.startsAt, startedAt:t.startedAt, status:t.status,
    recurring:t.recurring ? {key:t.recurring.key} : undefined,
    notices:start ? {start:{sent:start.sent,sentAt:start.sentAt}} : undefined});
}

module.exports = {readSchedule, scheduleRow};
