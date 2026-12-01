import { run } from "uebersicht";
import { command } from "./command.js";
import { GTD, REVIEW_AGENT, REVIEW_STATUS } from "./config.js";
import { joinNotes } from "./notes.js";
import {
  addReminder, completeReminder, deleteReminder, showInbox, showReminder, uncompleteReminder,
} from "./reminders.js";
import { isDone } from "./selectors.js";
import { exec, quote } from "./shell.js";

const POLL_MS = 5000;
const MAX_POLLS = 60;

const load = (dispatch) =>
  run(command)
    .then((output) => dispatch({ type: "DATA", output, error: null }))
    .catch((error) => dispatch({ type: "DATA", output: "", error }));

export const refresh = (state, dispatch) => {
  if (state.refreshing) return;
  dispatch({ type: "REFRESHING" });
  load(dispatch);
};

export const capture = (state, dispatch) => {
  const title = state.draft.trim();
  if (!title || state.busy) return;
  dispatch({ type: "BUSY" });
  addReminder({ title, due: state.draftDue })
    .then(() => {
      dispatch({ type: "ADDED" });
      load(dispatch);
    })
    .catch(() => dispatch({ type: "FAILED", message: "Couldn't add that to your Inbox. Try again in a bit." }));
};

export const captureFull = (state, dispatch) => {
  const { title, notes, due, tag } = state.form;
  if (!title.trim() || state.busy) return;
  dispatch({ type: "BUSY" });
  addReminder({ title: title.trim(), notes: joinNotes(notes, tag), due })
    .then(() => {
      dispatch({ type: "SAVED" });
      load(dispatch);
    })
    .catch(() => dispatch({ type: "FAILED", message: "Couldn't add that to your Inbox. Try again in a bit." }));
};

export const completeItem = (state, dispatch, item) => {
  if (state.busy) return;
  dispatch({ type: "BUSY" });
  completeReminder(item.externalId)
    .then(() => {
      dispatch({ type: "COMPLETED", id: item.id });
      load(dispatch);
    })
    .catch(() => dispatch({ type: "FAILED", message: "Couldn't complete the reminder. Try ↻ in a bit." }));
};

// Deleting can't be undone, so the first click only asks.
export const deleteItem = (state, dispatch, item) => {
  if (state.busy) return;
  if (state.confirmDelete !== item.id) {
    dispatch({ type: "CONFIRM_DELETE", id: item.id });
    return;
  }
  dispatch({ type: "BUSY" });
  deleteReminder(item.externalId)
    .then(() => {
      dispatch({ type: "DELETED", id: item.id });
      load(dispatch);
    })
    .catch(() => dispatch({ type: "FAILED", message: "Couldn't delete the reminder. Try ↻ in a bit." }));
};

export const openItem = (state, dispatch, item) => {
  if (state.busy) return;
  dispatch({ type: "BUSY" });
  showReminder(item.externalId)
    .then(() => dispatch({ type: "IDLE" }))
    .catch(() =>
      showInbox()
        .then(() => dispatch({
          type: "FAILED", level: "warning", message: "Couldn't find that reminder, so I opened your Inbox list.",
        }))
        .catch(() => dispatch({
          type: "FAILED",
          message: "Couldn't open Reminders. Allow Übersicht in System Settings > Privacy & Security > Automation.",
        })));
};

export const schedule = (state, dispatch, item, day) => {
  if (state.busy) return;
  dispatch({ type: "BUSY" });
  const due = item.src === "inbox" ? item.date : "";
  exec(`${GTD} schedule ${[day, item.title, item.url || "", due].map(quote).join(" ")}`)
    .then((output) => {
      dispatch({ type: "SCHEDULED", item, task: JSON.parse(output) });
      if (item.src !== "inbox") return;
      completeReminder(item.externalId).catch(() =>
        dispatch({
          type: "FAILED", level: "warning",
          message: "Scheduled, but the reminder is still open. Complete it in Reminders.",
        }));
    })
    .catch(() => dispatch({ type: "FAILED", message: "Couldn't schedule that. Try again in a bit." }));
};

export const toggleDone = (state, dispatch, item) => {
  if (state.busy) return;
  const update = isDone(state, item) ? uncompleteReminder : completeReminder;
  if (item.src !== "inbox") {
    dispatch({ type: "DONE", item });
    return;
  }
  dispatch({ type: "BUSY" });
  update(item.externalId)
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
