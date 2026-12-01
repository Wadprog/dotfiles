import { exec, quote } from "./shell.js";
import { INBOX_LIST, REMINDERS } from "./config.js";

const inbox = quote(INBOX_LIST);

export const addReminder = ({ title, notes = "", due = "" }) => {
  const options = [due && `--due-date ${quote(due)}`, notes && `--notes=${quote(notes)}`].filter(Boolean);
  return exec([REMINDERS, "add", inbox, ...options, "--", quote(title)].join(" "));
};

const byId = (verb) => (id) => exec(`${REMINDERS} ${verb} ${inbox} ${quote(id)}`);
export const completeReminder = byId("complete");
export const uncompleteReminder = byId("uncomplete");
export const deleteReminder = byId("delete");

// The argument goes through argv, and the timeout covers an unanswered
// permission prompt to control Reminders.
const tellReminders = (target, arg) => {
  const script = ["on run argv", 'tell application "Reminders"', `show ${target}`, "activate", "end tell", "end run"];
  const lines = script.map((line) => `-e ${quote(line)}`).join(" ");
  return exec(`perl -e 'alarm shift; exec @ARGV' 30 osascript ${lines} ${quote(arg)}`);
};

// "show" fails for an unknown id. The x-apple-reminderkit URL scheme reports
// success even then, so it can't be used to decide when to fall back.
export const showReminder = (id) => tellReminders('reminder id ("x-apple-reminder://" & (item 1 of argv))', id);
export const showInbox = () => tellReminders("list (item 1 of argv)", INBOX_LIST);
