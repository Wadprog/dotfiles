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

const persist = ({ selected, x, y }) => saveConfig(SETTINGS, { repos: selected, x, y });

export const toggleRepo = (state, dispatch, repo) => {
  const selected = state.selected.includes(repo)
    ? state.selected.filter((r) => r !== repo)
    : [...state.selected, repo];
  dispatch({ type: "SELECT_REPOS", selected });
  persist({ ...state, selected });
};

export const move = (state, dispatch, { x, y }) => {
  dispatch({ type: "MOVED", x, y });
  persist({ ...state, x, y });
};
