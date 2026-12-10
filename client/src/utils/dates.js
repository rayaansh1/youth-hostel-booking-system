// Date helpers. All dates are handled as 'YYYY-MM-DD' strings in local time
// so a booking never shifts by a day because of time zones.

const pad = (n) => String(n).padStart(2, '0');

export const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

const parse = (iso) => {
  const [y, m, d] = String(iso).slice(0, 10).split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const todayISO = () => toISO(new Date());

export const addDays = (iso, n) => {
  const d = parse(iso);
  d.setDate(d.getDate() + n);
  return toISO(d);
};

const utcDay = (iso) => {
  const [y, m, d] = String(iso).slice(0, 10).split('-').map(Number);
  return Date.UTC(y, m - 1, d);
};

export const nightsBetween = (a, b) => {
  if (!a || !b) return 0;
  return Math.round((utcDay(b) - utcDay(a)) / 86400000);
};

export const formatDate = (value) => {
  if (!value) return '—';
  return parse(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

export const formatINR = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');
