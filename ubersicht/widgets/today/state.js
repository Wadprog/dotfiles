import { DEFAULT_ACCENT, DEFAULT_FLAVOR } from "../../lib/settings.js";
import { today } from "./dates.js";
import { parseOutput } from "./parse.js";
import { persist } from "./storage.js";

export const initialState = {
  loaded: false, view: "today", showSettings: false, refreshing: false,
  school: [], tasks: [], reminders: [], inbox: [], linear: [], linearOn: false,
  failed: [],       // sources that could not be read
  notice: "",       // last failed action
  busy: false,      // an action is being saved
  day: "", picks: [],
  done: [],         // finished picks, cleared every day
  doneTasks: [],    // finished Tasks events, kept so they don't roll over
  draft: "", draftDue: "",
  planning: "", weekOffset: 0,
  review: { generated: "", body: "" }, reviewStatus: "",
  leadDays: 3, flavor: DEFAULT_FLAVOR, accent: DEFAULT_ACCENT, x: 20, y: 420,
};

const SAVED_SETTINGS = ["leadDays", "flavor", "accent", "x", "y"];

const toggle = (ids, id) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]);

const restore = (state, saved) => {
  const next = {
    ...state, loaded: true, day: saved.day || today(),
    // Meetings are no longer tasks, so drop calendar picks from older versions.
    picks: (saved.picks || []).filter((p) => p.src !== "cal"),
    done: saved.done || [], doneTasks: saved.doneTasks || [],
  };
  SAVED_SETTINGS.forEach((k) => { if (saved[k] !== undefined) next[k] = saved[k]; });
  return next;
};

// Unfinished picks move to the new day. Tasks events need nothing here:
// overdue ones are shown until they are in doneTasks.
const rollOver = (state) =>
  state.day === today() ? state
    : { ...state, day: today(), picks: state.picks.filter((p) => !state.done.includes(p.id)), done: [] };

// Drop Inbox picks that were completed or deleted elsewhere, such as on the iPhone.
const dropGonePicks = (state, items) => {
  if (!items.reminders) return state;
  const open = items.reminders.map((r) => r.id);
  const picks = state.picks.filter((p) => p.src !== "inbox" || open.includes(p.id) || state.done.includes(p.id));
  return picks.length === state.picks.length ? state : { ...state, picks };
};

const applyOutput = (e, prev) => {
  const idle = { ...prev, refreshing: false };
  const parsed = !e.error && e.output ? parseOutput(e.output) : null;
  if (!parsed) return { ...idle, failed: ["all"] };

  const { items, failed, saved, review, reviewStatus } = parsed;
  const base = prev.loaded ? idle : restore(idle, saved);
  const next = dropGonePicks(rollOver(base), items);
  if (prev.loaded && next !== base) persist(next);
  return { ...next, ...items, failed, review, reviewStatus };
};

const withPersist = (next) => {
  persist(next);
  return next;
};

export const updateState = (e, prev) => {
  switch (e.type) {
    case "VIEW": return { ...prev, view: e.view, notice: "" };
    case "TOGGLE_SETTINGS": return { ...prev, showSettings: !prev.showSettings };
    case "REFRESHING": return { ...prev, refreshing: true };
    case "DRAFT": return { ...prev, [e.key]: e.value };
    case "PLANNING": return { ...prev, planning: prev.planning === e.id ? "" : e.id };
    case "WEEK": return { ...prev, weekOffset: e.offset };

    case "BUSY": return { ...prev, busy: true, notice: "" };
    case "FAILED": return { ...prev, busy: false, notice: e.message };
    case "IDLE": return { ...prev, busy: false };
    case "ADDED": return { ...prev, busy: false, draft: "", draftDue: "" };
    case "SCHEDULED":
      return withPersist({
        ...prev, busy: false, planning: "",
        tasks: [...prev.tasks, { ...e.task, id: `task:${e.task.id}:${e.task.date}`, src: "task" }],
        inbox: prev.inbox.filter((i) => i.id !== e.item.id),
        reminders: prev.reminders.filter((i) => i.id !== e.item.id),
        picks: prev.picks.filter((p) => p.id !== e.item.id),
      });

    case "PICK": {
      const has = prev.picks.some((p) => p.id === e.item.id);
      return withPersist({
        ...prev, planning: "",
        picks: has ? prev.picks.filter((p) => p.id !== e.item.id) : [...prev.picks, e.item],
      });
    }
    case "DONE": {
      const key = e.item.src === "task" ? "doneTasks" : "done";
      return withPersist({ ...prev, [key]: toggle(prev[key], e.item.id) });
    }
    case "SET": return withPersist({ ...prev, [e.key]: e.value });

    case "REVIEW_STARTED": return { ...prev, reviewStatus: "running" };
    case "REVIEW_FAILED": return { ...prev, reviewStatus: "error: " + e.message };
    default: return applyOutput(e, prev);
  }
};
