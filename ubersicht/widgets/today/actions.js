import { run } from "uebersicht";
import { command } from "./command.js";
import { GTD, INBOX_LIST, REMINDERS, REVIEW_AGENT, REVIEW_STATUS } from "./config.js";
import { isDone } from "./selectors.js";

const OK = "__gtd_ok__";
const POLL_MS = 5000;
const MAX_POLLS = 60;

const quote = (s) => "'" + String(s).replace(/'/g, "'\\''") + "'";

// Übersicht resolves run() even when the command fails, so success is
// confirmed with a marker that is only printed after exit code 0.
const exec = (cmd) =>
  run(`{ ${cmd} ; } 2>&1 && echo ${OK}`).then((output) => {
    const trimmed = output.trim();
    if (!trimmed.endsWith(OK)) throw new Error(trimmed);
    return trimmed.slice(0, -OK.length).trim();
  });

const load = (dispatch) =>
  run(command)
    .then((output) => dispatch({ type: "DATA", output, error: null }))
    .catch((error) => dispatch({ type: "DATA", output: "", error }));

export const refresh = (state, dispatch) => {
  if (state.refreshing) return;
  dispatch({ type: "REFRESHING" });
  load(dispatch);
};

const setReminder = (verb, id) => exec(`${REMINDERS} ${verb} ${quote(INBOX_LIST)} ${quote(id)}`);

export const capture = (state, dispatch) => {
  const title = state.draft.trim();
  if (!title || state.busy) return;
  const due = state.draftDue ? ` --due-date ${quote(state.draftDue)}` : "";
  dispatch({ type: "BUSY" });
  exec(`${REMINDERS} add ${quote(INBOX_LIST)}${due} -- ${quote(title)}`)
    .then(() => {
      dispatch({ type: "ADDED" });
      load(dispatch);
    })
    .catch(() => dispatch({ type: "FAILED", message: "Couldn't add that to your Inbox. Try again in a bit." }));
};

export const schedule = (state, dispatch, item, day) => {
  if (state.busy) return;
  dispatch({ type: "BUSY" });
  const due = item.src === "inbox" ? item.date : "";
  exec(`${GTD} schedule ${[day, item.title, item.url || "", due].map(quote).join(" ")}`)
    .then((output) => {
      dispatch({ type: "SCHEDULED", item, task: JSON.parse(output) });
      if (item.src !== "inbox") return;
      setReminder("complete", item.externalId).catch(() =>
        dispatch({ type: "FAILED", message: "Scheduled, but the reminder is still open. Complete it in Reminders." }));
    })
    .catch(() => dispatch({ type: "FAILED", message: "Couldn't schedule that. Try again in a bit." }));
};

export const toggleDone = (state, dispatch, item) => {
  if (state.busy) return;
  const verb = isDone(state, item) ? "uncomplete" : "complete";
  if (item.src !== "inbox") {
    dispatch({ type: "DONE", item });
    return;
  }
  dispatch({ type: "BUSY" });
  setReminder(verb, item.externalId)
    .then(() => {
      dispatch({ type: "DONE", item });
      dispatch({ type: "IDLE" });
      load(dispatch);
    })
    .catch(() => dispatch({ type: "FAILED", message: "Couldn't update the reminder. Try again in a bit." }));
};

// Runs through launchd so manual and Sunday reviews behave the same.
export const regenerate = (state, dispatch) => {
  if (state.reviewStatus === "running") return;
  dispatch({ type: "REVIEW_STARTED" });

  const poll = (left) =>
    setTimeout(() => {
      run(`cat "${REVIEW_STATUS}"`)
        .then((status) => {
          if (status.trim() !== "running") load(dispatch);
          else if (left > 0) poll(left - 1);
          else dispatch({ type: "REVIEW_FAILED", message: "The review is taking too long. Try ↻ in a bit." });
        })
        .catch(() => dispatch({ type: "REVIEW_FAILED", message: "Lost track of the review. Try ↻ in a bit." }));
    }, POLL_MS);

  exec(`launchctl kickstart gui/$(id -u)/${REVIEW_AGENT}`)
    .then(() => poll(MAX_POLLS))
    .catch(() => dispatch({ type: "REVIEW_FAILED", message: "Couldn't start the review. Run ubersicht-setup.sh again." }));
};
