import { DEFAULT_ACCENT, DEFAULT_FLAVOR } from "../../lib/settings.js";
import { FLAVORS } from "../../lib/theme.js";

export const initialState = {
  data: { review: [], mine: [] }, // last good GitHub results
  errKind: null,                  // null | "rate" | "other"
  refreshing: false,
  mode: "review", showSettings: false, settingsTab: "theme",
  saved: {},                      // what is in the settings file
  loaded: false, selected: [], flavor: DEFAULT_FLAVOR, accent: DEFAULT_ACCENT, x: 20, y: 220,
};

const applyResults = (event, prev) => {
  // Regular refresh, or a manual one from the ↻ button.
  const next = { ...prev, refreshing: false };
  let parsed = null;
  try { parsed = JSON.parse(event.output); } catch (e) {}

  if (event.error || !parsed) {
    next.errKind = "other"; // keep the last good list on screen
    return next;
  }

  next.errKind = parsed.err || null;
  if (!parsed.err) {
    next.data = { review: parsed.review || [], mine: parsed.mine || [] };
  }

  if (!prev.loaded) {
    const s = parsed.settings || {};
    next.selected = s.repos || [];
    if (FLAVORS[s.flavor]) next.flavor = s.flavor;
    if (s.accent) next.accent = s.accent;
    if (typeof s.x === "number") next.x = s.x;
    if (typeof s.y === "number") next.y = s.y;
    next.saved = { repos: next.selected, flavor: next.flavor, accent: next.accent, x: next.x, y: next.y };
    next.loaded = true;
  }
  return next;
};

export const updateState = (event, prev) => {
  switch (event.type) {
    case "MODE": return { ...prev, mode: event.mode };
    case "TOGGLE_SETTINGS": return { ...prev, showSettings: !prev.showSettings };
    case "SETTINGS_TAB": return { ...prev, settingsTab: event.tab };
    case "TOGGLE_REPO": {
      const selected = prev.selected.includes(event.repo)
        ? prev.selected.filter((r) => r !== event.repo)
        : [...prev.selected, event.repo];
      return { ...prev, selected };
    }
    case "FLAVOR": return { ...prev, flavor: event.flavor };
    case "ACCENT": return { ...prev, accent: event.accent };
    case "POS": return { ...prev, [event.axis]: Math.max(0, event.value) };
    case "SAVED": return { ...prev, showSettings: false, saved: event.saved };
    case "MOVED": return { ...prev, x: event.x, y: event.y, saved: event.saved };
    case "REFRESHING": return { ...prev, refreshing: true };
    default: return applyResults(event, prev);
  }
};
