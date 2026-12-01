import { DEFAULT_ACCENT, DEFAULT_FLAVOR } from "../../lib/settings.js";
import { today } from "./dates.js";
import { parseOutput } from "./parse.js";
import { persist } from "./storage.js";

export const initialState = {
  loaded: false, view: "today", showSettings: false,
  cal: [], school: [], linear: [], linearOn: false,
  day: "", picks: [], done: [],
  leadDays: 3, flavor: DEFAULT_FLAVOR, accent: DEFAULT_ACCENT, x: 20, y: 420,
};

const SAVED_SETTINGS = ["leadDays", "flavor", "accent", "x", "y"];

// Calendar events belong to their day; other unfinished items move to the next one.
const carryOver = (picks, done) => picks.filter((p) => p.src !== "cal" && !done.includes(p.id));

const restore = (state, saved, day) => {
  const picks = saved.picks || [];
  const done = saved.done || [];
  const next = { ...state, day, loaded: true };
  SAVED_SETTINGS.forEach((k) => { if (saved[k] !== undefined) next[k] = saved[k]; });
  return saved.day === day
    ? { ...next, picks, done }
    : { ...next, picks: carryOver(picks, done), done: [] };
};

const applyOutput = (e, prev) => {
  if (e.error || !e.output) return prev;

  const { items, saved } = parseOutput(e.output);
  const next = { ...prev, ...items };
  const day = today();

  if (!prev.loaded) return restore(next, saved, day);

  if (prev.day !== day) {
    const rolled = { ...next, day, picks: carryOver(prev.picks, prev.done), done: [] };
    persist(rolled);
    return rolled;
  }
  return next;
};

export const updateState = (e, prev) => {
  let next;
  switch (e.type) {
    case "VIEW": return { ...prev, view: e.view };
    case "TOGGLE_SETTINGS": return { ...prev, showSettings: !prev.showSettings };
    case "PICK": {
      const has = prev.picks.some((p) => p.id === e.item.id);
      next = { ...prev, picks: has ? prev.picks.filter((p) => p.id !== e.item.id) : [...prev.picks, e.item] };
      break;
    }
    case "DONE":
      next = { ...prev, done: prev.done.includes(e.id) ? prev.done.filter((d) => d !== e.id) : [...prev.done, e.id] };
      break;
    case "SET":
      next = { ...prev, [e.key]: e.value };
      break;
    default:
      return applyOutput(e, prev);
  }
  persist(next);
  return next;
};
