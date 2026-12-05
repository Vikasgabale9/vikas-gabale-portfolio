const OFFSET = '+05:30';
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
function validDate(s) { if (typeof s !== 'string' || !ISO_DATE.test(s)) return false; const date = new Date(`${s}T00:00:00Z`); return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === s; }
function addDays(s, n) { const [y, m, d] = s.split('-').map(Number); const date = new Date(Date.UTC(y, m - 1, d + n)); return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`; }
function todayInKolkata(now) { const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now); const get = t => parts.find(p => p.type === t).value; return `${get('year')}-${get('month')}-${get('day')}`; }
export function calculateDateRange(range, customStart = '', customEnd = '', now = new Date()) {
  const today = todayInKolkata(now);
  let startDate, endDate;
  if (range === 'custom') { startDate = customStart; endDate = customEnd; }
  else { const days = { today: 1, '7d': 7, '30d': 30, '90d': 90 }[range]; if (!days) throw new RangeError('Unsupported date range.'); startDate = addDays(today, 1 - days); endDate = today; }
  if (!validDate(startDate) || !validDate(endDate) || startDate > endDate) throw new RangeError('Choose valid dates with the start on or before the end.');
  const count = (Date.parse(`${endDate}T00:00:00Z`) - Date.parse(`${startDate}T00:00:00Z`)) / 86400000 + 1;
  if (count > 367) throw new RangeError('The selected range cannot exceed 367 calendar days.');
  const start = new Date(`${startDate}T00:00:00${OFFSET}`);
  const exclusiveEnd = new Date(`${addDays(endDate, 1)}T00:00:00${OFFSET}`);
  const end = exclusiveEnd > now ? now : exclusiveEnd;
  return { start: start.toISOString(), end: end.toISOString() };
}
