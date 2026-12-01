export const isoDay = (d) =>
  d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");

export const today = () => isoDay(new Date());

// Noon avoids daylight-saving surprises when moving by whole days.
const atNoon = (date) => new Date(date + "T12:00");

export const addDays = (date, n) => {
  const d = atNoon(date);
  d.setDate(d.getDate() + n);
  return isoDay(d);
};

export const daysUntil = (date) => Math.round((atNoon(date) - atNoon(today())) / 86400000);

export const dueLabel = (d) =>
  d < -1 ? `${-d} days overdue` :
  d === -1 ? "due yesterday" :
  d === 0 ? "due today" :
  d === 1 ? "due tomorrow" :
  `due in ${d} days`;

// The color class for a deadline: danger up to today, warning for tomorrow.
export const dueColor = (d) => (d <= 0 ? " text-danger" : d === 1 ? " text-warning" : "");

// Monday to Sunday. On Sundays "this week" is nearly over, so plan the next one.
export const weekDays = (offset) => {
  const day = today();
  const weekday = atNoon(day).getDay();
  const monday = addDays(day, weekday === 0 ? 1 : 1 - weekday);
  return [0, 1, 2, 3, 4, 5, 6].map((i) => addDays(monday, i + offset * 7));
};

const NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const dayName = (date) => NAMES[atNoon(date).getDay()];
export const dayLabel = (date) => `${dayName(date)} ${Number(date.slice(8))}`;
