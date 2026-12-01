import { run } from "uebersicht";
import { saveConfig } from "../../lib/storage.js";
import { command } from "./command.js";
import { SETTINGS } from "./config.js";

export const refresh = (state, dispatch) => {
  if (state.refreshing) return;
  dispatch({ type: "REFRESHING" });
  run(command)
    .then((output) => dispatch({ type: "DATA", output, error: null }))
    .catch((error) => dispatch({ type: "DATA", output: "", error }));
};

export const save = ({ selected, flavor, accent, x, y }, dispatch) => {
  const saved = { repos: selected, flavor, accent, x, y };
  saveConfig(SETTINGS, saved).then(() => dispatch({ type: "SAVED", saved }));
};

// Saves only the position, so unsaved changes in the settings panel stay unsaved.
export const move = (state, dispatch, { x, y }) => {
  const saved = { ...state.saved, x, y };
  dispatch({ type: "MOVED", x, y, saved });
  saveConfig(SETTINGS, saved);
};
