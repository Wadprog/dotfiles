import { addDays, daysUntil, dayLabel, dueColor, dueLabel, today } from "./dates.js";

export const isDone = (state, item) =>
  (item.src === "task" ? state.doneTasks : state.done).includes(item.id);

export const isPicked = (state, id) => state.picks.some((p) => p.id === id);

// Tasks for today, unfinished ones from earlier days, and anything picked for today.
export const todayItems = (state) => {
  const day = today();
  const tasks = state.tasks.filter((t) => t.date === day || (t.date < day && !isDone(state, t)));
  return [...tasks, ...state.picks];
};

export const doneCount = (state) => todayItems(state).filter((i) => isDone(state, i)).length;

export const tasksOn = (state, day) => state.tasks.filter((t) => t.date === day);

// Overdue reminders, tasks and issues stay visible until they are finished.
export const deadlines = (state) => {
  const tasksWithDue = state.tasks
    .filter((t) => t.due && !isDone(state, t))
    .map((t) => ({ ...t, date: t.due }));
  const reminders = state.reminders.filter((r) => !isDone(state, r));

  return [...state.school, ...state.linear, ...reminders, ...tasksWithDue]
    .filter((i) => i.date)
    .map((i) => ({ ...i, days: daysUntil(i.date) }))
    .filter((i) => i.days <= state.leadDays && (i.days >= 0 || i.src !== "school"))
    .sort((a, b) => a.days - b.days);
};

export const deadlinesLabel = ({ leadDays }) => {
  if (leadDays === 0) return "Deadlines · today";
  const end = dayLabel(addDays(today(), leadDays));
  return `Deadlines · next ${leadDays} ${leadDays === 1 ? "day" : "days"} (to ${end})`;
};

const SOURCES = { task: "Task", inbox: "Inbox", linear: "Linear", school: "School" };

export const describe = (item) => {
  const parts = [SOURCES[item.src] || ""];
  if (item.src === "task" && item.date < today()) parts.push(`from ${dayLabel(item.date)}`);
  if (item.src !== "task" && item.date) parts.push(dueLabel(daysUntil(item.date)));
  return parts.join(" · ");
};

export const describeColor = (item) => {
  if (item.src === "task") return item.date < today() ? " text-warning" : "";
  return item.date ? dueColor(daysUntil(item.date)) : "";
};

// The day a Linear issue is already planned for, if any.
export const scheduledDay = (state, item) => {
  const task = item.url && state.tasks.find((t) => t.url === item.url && !isDone(state, t));
  return task ? task.date : "";
};

const FAILURES = {
  school: "your school calendar", tasks: "your Tasks calendar", reminders: "Reminders", linear: "Linear",
};

// Failed actions are more serious than a source that will be retried.
export const noticeFor = ({ notice, noticeLevel, failed }) => {
  if (notice) return { level: noticeLevel, text: notice };
  if (failed.includes("all")) return { level: "warning", text: "Couldn't refresh. Try ↻ in a bit." };
  if (failed.length > 0) {
    const sources = failed.map((f) => FAILURES[f]).join(", ");
    return { level: "warning", text: `Couldn't reach ${sources}. Try ↻ in a bit.` };
  }
  return null;
};
