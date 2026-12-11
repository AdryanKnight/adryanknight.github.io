'use strict';
const FIELDS = ['code','name','length','start','resort','perPerson','image','description'];
const CODE_PATTERN = /^[A-Za-z0-9_-]{2,30}$/;
function validateTrip(input, { partial = false } = {}) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return { error: 'A JSON object is required.' };
  const unknown = Object.keys(input).filter(key => !FIELDS.includes(key));
  if (unknown.length) return { error: `Unknown fields: ${unknown.join(', ')}` };
  if (!partial && FIELDS.some(key => input[key] === undefined)) return { error: 'All trip fields are required.' };
  const result = {};
  for (const key of FIELDS) {
    if (input[key] === undefined) continue;
    if (typeof input[key] !== 'string' || !input[key].trim()) return { error: `${key} must be a nonempty string.` };
    const value = input[key].trim();
    if (value.length > (key === 'description' ? 2000 : 200)) return { error: `${key} is too long.` };
    if (key === 'code' && !CODE_PATTERN.test(value)) return { error: 'Invalid trip code.' };
    if (key === 'start') {
      if (!/^\d{4}-\d{2}-\d{2}/.test(value) || Number.isNaN(Date.parse(value))) return { error: 'Invalid start date.' };
      result[key] = new Date(value);
    } else result[key] = value;
  }
  if (partial && Object.keys(result).length === 0) return { error: 'At least one update field is required.' };
  return { value: result };
}
function validateCode(code) { return typeof code === 'string' && CODE_PATTERN.test(code); }
module.exports = { validateTrip, validateCode };
