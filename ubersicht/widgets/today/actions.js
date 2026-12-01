import { run } from "uebersicht";
import { command } from "./command.js";

export const refresh = (dispatch) =>
  run(command)
    .then((output) => dispatch({ type: "DATA", output, error: null }))
    .catch(() => {});
