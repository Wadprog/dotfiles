import { DEFAULT_ACCENT, DEFAULT_FLAVOR } from "../../lib/settings.js";
import { today } from "./dates.js";
import { parseOutput } from "./parse.js";
import { persist } from "./storage.js";

const EMPTY_FORM = { title: "", notes: "", due: "", tag: "" };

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
  panelOpen: false, expandedItem: "", confirmDelete: "",
  form: EMPTY_FORM, // the panel's capture form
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

// Notes are private, so they are never written to disk with a pick.
const toPick = ({ notes, tag, ...item }) => item;

const without = (items, id) => items.filter((i) => i.id !== id);

const removeItem = (state, id) => ({
  ...state, busy: false, confirmDelete: "", expandedItem: "",
  inbox: without(state.inbox, id), reminders: without(state.reminders, id),
});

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

    case "OPEN_PANEL": return { ...prev, panelOpen: true, notice: "" };
    case "CLOSE_PANEL": return { ...prev, panelOpen: false, confirmDelete: "", notice: "" };
    case "FORM": return { ...prev, form: { ...prev.form, [e.key]: e.value } };
    case "SAVED": return { ...prev, busy: false, form: EMPTY_FORM };
    case "EXPAND_ITEM":
      return { ...prev, confirmDelete: "", expandedItem: prev.expandedItem === e.id ? "" : e.id };
    case "CONFIRM_DELETE": return { ...prev, confirmDelete: e.id, notice: "" };
    case "COMPLETED": {
      const next = removeItem(prev, e.id);
      const picked = prev.picks.some((p) => p.id === e.id) && !prev.done.includes(e.id);
      return picked ? withPersist({ ...next, done: [...prev.done, e.id] }) : next;
    }
    case "DELETED":
      return withPersist({ ...removeItem(prev, e.id), picks: without(prev.picks, e.id) });

    case "PICK": {
      const has = prev.picks.some((p) => p.id === e.item.id);
      return withPersist({
        ...prev, planning: "",
        picks: has ? prev.picks.filter((p) => p.id !== e.item.id) : [...prev.picks, toPick(e.item)],
      });
    }
    case "DONE": {
      const key = e.item.src === "task" ? "doneTasks" : "done";
      return withPersist({ ...prev, [key]: toggle(prev[key], e.item.id) });
    }
    case "MOVED": return withPersist({ ...prev, x: e.x, y: e.y });
    case "SET": return withPersist({ ...prev, [e.key]: e.value });

    case "REVIEW_STARTED": return { ...prev, reviewStatus: "running" };
    case "REVIEW_FAILED": return { ...prev, reviewStatus: "error: " + e.message };
    default: return applyOutput(e, prev);
  }
};
