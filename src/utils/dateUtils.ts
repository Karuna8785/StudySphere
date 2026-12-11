export function toISODate(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDays(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

export function daysUntil(targetIsoDate: string): number {
  const today = new Date(`${toISODate()}T00:00:00`);
  const target = new Date(`${targetIsoDate}T00:00:00`);
  return Math.ceil((target.getTime() - today.getTime()) / 86400000);
}

export function formatShortDate(isoDate: string): string {
  const d = new Date(isoDate.includes('T') ? isoDate : `${isoDate}T00:00:00`);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function getLastNDays(n: number): string[] {
  const today = toISODate();
  return Array.from({ length: n }, (_, i) => addDays(today, i - (n - 1)));
}
