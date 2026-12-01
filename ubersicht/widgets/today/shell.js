import { run } from "uebersicht";

const OK = "__gtd_ok__";

export const quote = (s) => "'" + String(s).replace(/'/g, "'\\''") + "'";

// Übersicht resolves run() even when the command fails, so success is
// confirmed with a marker that is only printed after exit code 0.
export const exec = (cmd) =>
  run(`{ ${cmd} ; } 2>&1 && echo ${OK}`).then((output) => {
    const trimmed = output.trim();
    if (!trimmed.endsWith(OK)) throw new Error(trimmed);
    return trimmed.slice(0, -OK.length).trim();
  });
