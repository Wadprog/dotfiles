import { daysUntil, dueLabel } from "./dates.js";

export const isPicked = (state, id) => state.picks.some((p) => p.id === id);
export const isDone = (state, id) => state.done.includes(id);
export const doneCount = (state) => state.picks.filter((p) => isDone(state, p.id)).length;

export const dueSoon = ({ school, leadDays }) =>
  school
    .map((item) => ({ ...item, days: daysUntil(item.date) }))
    .filter(({ days }) => days >= 0 && days <= leadDays);

export const describe = ({ src, time, date }) => {
  if (src === "cal") return time ? `Calendar · ${time}` : "Calendar";
  if (src === "school") return `School · ${dueLabel(daysUntil(date))}`;
  return "Linear";
};
