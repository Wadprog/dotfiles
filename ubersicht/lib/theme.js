import { CARD_WIDTH, DEFAULT_ACCENT, DEFAULT_FLAVOR } from "./settings.js";

// Catppuccin palettes
export const FLAVORS = {
  latte:     { base: "#eff1f5", surface0: "#ccd0da", surface1: "#bcc0cc", text: "#4c4f69", subtext: "#6c6f85",
               accents: { mauve: "#8839ef", blue: "#1e66f5", lavender: "#7287fd", teal: "#179299", green: "#40a02b", yellow: "#df8e1d", peach: "#fe640b", red: "#d20f39", pink: "#ea76cb" } },
  frappe:    { base: "#303446", surface0: "#414559", surface1: "#51576d", text: "#c6d0f5", subtext: "#a5adce",
               accents: { mauve: "#ca9ee6", blue: "#8caaee", lavender: "#babbf1", teal: "#81c8be", green: "#a6d189", yellow: "#e5c890", peach: "#ef9f76", red: "#e78284", pink: "#f4b8e4" } },
  macchiato: { base: "#24273a", surface0: "#363a4f", surface1: "#494d64", text: "#cad3f5", subtext: "#a5adcb",
               accents: { mauve: "#c6a0f6", blue: "#8aadf4", lavender: "#b7bdf8", teal: "#8bd5ca", green: "#a6da95", yellow: "#eed49f", peach: "#f5a97f", red: "#ed8796", pink: "#f5bde6" } },
  mocha:     { base: "#1e1e2e", surface0: "#313244", surface1: "#45475a", text: "#cdd6f4", subtext: "#a6adc8",
               accents: { mauve: "#cba6f7", blue: "#89b4fa", lavender: "#b4befe", teal: "#94e2d5", green: "#a6e3a1", yellow: "#f9e2af", peach: "#fab387", red: "#f38ba8", pink: "#f5c2e7" } },
};
export const FLAVOR_LABELS = { latte: "Latte", frappe: "Frappé", macchiato: "Macchiato", mocha: "Mocha" };

export const palette = (flavor) => FLAVORS[flavor] || FLAVORS[DEFAULT_FLAVOR];

// The CSS variables used in styles.js, as an inline style.
export const themeVars = ({ flavor, accent }) => {
  const p = palette(flavor);
  return {
    "--base": p.base, "--base-a": p.base + "d9", "--surface0": p.surface0, "--surface1": p.surface1,
    "--text": p.text, "--subtext": p.subtext, "--accent": p.accents[accent] || p.accents[DEFAULT_ACCENT],
  };
};

// A position saved on a bigger screen must not put the card, and its grip, out of reach.
const within = (value, screen, size) => `max(0px, min(${value}px, 100${screen} - ${size}px))`;
const MIN_VISIBLE_HEIGHT = 100;

// Inline style for a .card: its position plus the theme.
export const cardStyle = (settings) => ({
  left: within(settings.x, "vw", CARD_WIDTH),
  bottom: within(settings.y, "vh", MIN_VISIBLE_HEIGHT),
  ...themeVars(settings),
});
