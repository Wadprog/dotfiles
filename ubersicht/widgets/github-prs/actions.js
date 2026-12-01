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
  saveConfig(SETTINGS, { repos: selected, flavor, accent, x, y })
    .then(() => dispatch({ type: "SAVED" }));
};
