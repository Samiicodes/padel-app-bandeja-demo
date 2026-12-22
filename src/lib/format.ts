const DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

export const dayShort = (d: Date) => DAYS[d.getDay()];
export const monthShort = (d: Date) => MONTHS[d.getMonth()];
export const timeLabel = (d: Date) =>
  `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;

// e.g. "FRI 25 DEC, 19:00"
export const dateTimeLabel = (d: Date) =>
  `${dayShort(d)} ${d.getDate()} ${monthShort(d)}, ${timeLabel(d)}`;

export const formatPrice = (pounds: number) => `£${pounds}`;

// "Just now", "5h ago", "3d ago"
export const hoursAgoLabel = (hours: number) =>
  hours < 1 ? 'Just now' : hours < 24 ? `${Math.floor(hours)}h ago` : `${Math.floor(hours / 24)}d ago`;

// Minutes since something happened: "just now", "55 min ago", "3h ago", "2d ago"
export const minutesAgoLabel = (minutes: number) =>
  minutes < 1
    ? 'just now'
    : minutes < 60
      ? `${minutes} min ago`
      : minutes < 1440
        ? `${Math.floor(minutes / 60)}h ago`
        : `${Math.floor(minutes / 1440)}d ago`;

export const daysAgoLabel = (days: number) =>
  days === 1 ? 'Yesterday' : `${days} days ago`;

// The next date that falls on `weekday` (0 = Sunday ... 6 = Saturday) at `time` ("19:00").
// Used by the demo data so the tournaments always look upcoming, whenever the demo is opened.
export function nextOccurrence(weekday: number, time: string, extraWeeks = 0): Date {
  const [hours, minutes] = time.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  date.setDate(date.getDate() + ((weekday - date.getDay() + 7) % 7) + extraWeeks * 7);
  if (date.getTime() <= Date.now()) date.setDate(date.getDate() + 7);
  return date;
}
