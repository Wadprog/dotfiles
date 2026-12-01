// Values shared by every widget. Edit here to change them all.
export const FONT_FAMILY = "-apple-system, sans-serif";
export const FONT_SIZE = "13px";
export const CARD_WIDTH = 340;

export const DEFAULT_FLAVOR = "mocha";

// The theme's colors and their defaults. Each one becomes a CSS variable, such as --danger.
export const COLOR_ROLES = [
  { key: "accent", label: "Accent", fallback: "mauve" },
  { key: "danger", label: "Danger", fallback: "red" },      // errors, overdue, due today, delete
  { key: "warning", label: "Warning", fallback: "yellow" }, // due tomorrow, temporary problems
  { key: "success", label: "Success", fallback: "green" },  // done, all clear
  { key: "info", label: "Info", fallback: "blue" },         // tags, scheduled days
];

// Übersicht's shell does not have Homebrew on its PATH.
const BREW_BIN = "/opt/homebrew/bin";
export const GH = `${BREW_BIN}/gh`;
export const ICAL_BUDDY = `${BREW_BIN}/icalBuddy`;

// Expanded by the shell, so use these inside double quotes.
export const CONFIG_DIR = "$HOME/.config";
export const configPath = (name) => `${CONFIG_DIR}/${name}`;
