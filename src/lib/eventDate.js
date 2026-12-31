// Parses an event's "YYYY-MM-DD" date as a local calendar day.
// `new Date("2027-01-21")` is UTC midnight, which shifts a day earlier in US timezones.
export function parseEventDate(value) {
  if (!value) return null;
  if (value instanceof Date) return value;
  const [y, m, d] = String(value).slice(0, 10).split("-").map(Number);
  if (!y || !m || !d) return new Date(value);
  return new Date(y, m - 1, d);
}