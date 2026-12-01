import { run } from "uebersicht";
import { DEFAULT_ACCENT, DEFAULT_FLAVOR, configPath } from "./settings.js";
import { saveConfig } from "./storage.js";
import { FLAVORS } from "./theme.js";

const FILE = configPath("ubersicht-theme.json");
const EVENT = "ubersicht-theme";

// Window events reach the widgets on this screen. Every screen is its own page,
// so the channel reaches the others.
const channel = typeof BroadcastChannel === "function" ? new BroadcastChannel(EVENT) : null;

export const DEFAULT_THEME = { flavor: DEFAULT_FLAVOR, accent: DEFAULT_ACCENT };

const clean = (theme) => {
  const { flavor, accent } = theme || {};
  const known = FLAVORS[flavor] ? flavor : DEFAULT_FLAVOR;
  return { flavor: known, accent: FLAVORS[known].accents[accent] ? accent : DEFAULT_ACCENT };
};

// Resolves to null when there is no readable theme file.
export const loadTheme = () =>
  run(`cat "${FILE}" 2>/dev/null`)
    .then((output) => clean(JSON.parse(output)))
    .catch(() => null);

export const saveTheme = (theme) => {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: theme }));
  if (channel) channel.postMessage(theme);
  return saveConfig(FILE, theme);
};

// Calls back with every theme change, and returns a function to stop.
export const onThemeChange = (callback) => {
  const onEvent = (e) => callback(clean(e.detail));
  const onMessage = (e) => callback(clean(e.data));
  window.addEventListener(EVENT, onEvent);
  if (channel) channel.addEventListener("message", onMessage);
  return () => {
    window.removeEventListener(EVENT, onEvent);
    if (channel) channel.removeEventListener("message", onMessage);
  };
};
