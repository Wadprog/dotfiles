import { maxY } from "./theme.js";

const clamp = (value, max) => Math.round(Math.min(Math.max(0, value), Math.max(0, max)));

// Turns the ghost's top-left corner into a card position that stays on screen.
// y counts from the bottom, and never exceeds what the sliders can show.
export const dropPosition = ({ left, top, width, height }) => ({
  x: clamp(left, window.innerWidth - width),
  y: clamp(window.innerHeight - top - height, Math.min(window.innerHeight - height, maxY())),
});
