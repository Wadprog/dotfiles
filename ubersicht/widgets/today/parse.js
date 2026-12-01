import { addDays, isoDay, today } from "./dates.js";
import { INBOX_LIST } from "./config.js";
import { splitNotes } from "./notes.js";

const HEADER = /^##(SCHOOL|TASKS|REMINDERS|LINEAR|STATUS|REVIEW|CFG|END)$/;

// Groups the command's output lines by their "##NAME" header.
const splitSections = (output) => {
  const sections = {};
  let current = null;
  output.split("\n").forEach((line) => {
    const header = line.match(HEADER);
    if (header) {
      current = header[1];
      sections[current] = [];
    } else if (current) {
      sections[current].push(line);
    }
  });
  return sections;
};

const text = (lines = []) => lines.join("\n").trim();

const parseSchool = (lines) => {
  if (!lines || lines.some((l) => l.startsWith("error:"))) throw new Error("school");
  return lines.filter((l) => l.trim()).map((line) => {
    const split = line.lastIndexOf("~");
    const title = (split < 0 ? line : line.slice(0, split)).trim();
    const when = split < 0 ? "" : line.slice(split + 1);
    const day = (when.match(/\d{4}-\d{2}-\d{2}/) || [today()])[0];
    const time = (when.match(/\d{2}:\d{2}/) || [""])[0];
    // A midnight deadline is really the end of the day before.
    const date = time === "00:00" ? addDays(day, -1) : day;
    return { id: `school:${title}:${day}`, src: "school", title, date };
  });
};

const parseTasks = (lines) =>
  JSON.parse(text(lines)).map((t) => ({ ...t, id: `task:${t.id}:${t.date}`, src: "task" }));

const parseReminders = (lines) =>
  JSON.parse(text(lines)).map((r) => ({
    id: "inbox:" + r.externalId, src: "inbox", title: r.title, list: r.list,
    externalId: r.externalId, date: r.dueDate ? isoDay(new Date(r.dueDate)) : "",
    ...splitNotes(r.notes),
  }));

const parseLinear = (lines) =>
  JSON.parse(text(lines)).data.viewer.assignedIssues.nodes.map((n) => ({
    id: "linear:" + n.identifier, src: "linear", title: `${n.identifier} ${n.title}`, url: n.url, date: n.dueDate || "",
  }));

const parseReview = (lines) => {
  const [, generated = "", body = ""] = text(lines).match(/^Generated: (.*)\n+([\s\S]*)$/) || [];
  return { generated, body };
};

const parseSaved = (lines) => {
  try { return JSON.parse(text(lines)) || {}; } catch (err) { return {}; }
};

// Returns null when the output is incomplete. A source that could not be read
// is listed in failed and left out of items, so its last good data stays.
export const parseOutput = (output) => {
  const sections = splitSections(output);
  if (!sections.END) return null;

  const items = { linearOn: text(sections.LINEAR) !== "nokey" };
  const failed = [];
  const read = (key, name, parser, lines) => {
    try { items[key] = parser(lines); } catch (err) { failed.push(name); }
  };

  read("school", "school", parseSchool, sections.SCHOOL);
  read("tasks", "tasks", parseTasks, sections.TASKS);
  read("reminders", "reminders", parseReminders, sections.REMINDERS);
  if (items.reminders) items.inbox = items.reminders.filter((r) => r.list === INBOX_LIST);
  if (items.linearOn) read("linear", "linear", parseLinear, sections.LINEAR);
  else items.linear = [];

  return {
    items, failed,
    saved: parseSaved(sections.CFG),
    review: parseReview(sections.REVIEW),
    reviewStatus: text(sections.STATUS),
  };
};
