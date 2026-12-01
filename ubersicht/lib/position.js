const clamp = (value, max) => Math.round(Math.min(Math.max(0, value), Math.max(0, max)));

// Turns the ghost's top-left corner into a card position that stays on screen.
// y counts from the bottom.
export const dropPosition = ({ left, top, width, height }) => ({
  x: clamp(left, window.innerWidth - width),
  y: clamp(window.innerHeight - top - height, window.innerHeight - height),
});
