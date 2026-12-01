import { today } from "./dates.js";

// Groups the command's output lines by their "##NAME" header.
const splitSections = (output) => {
  const sections = {};
  let current = null;
  output.split("\n").forEach((line) => {
    if (line.startsWith("##")) {
      current = line.slice(2).trim();
      sections[current] = [];
    } else if (current && line.trim()) {
      sections[current].push(line);
    }
  });
  return sections;
};

const parseEvents = (lines = [], src) =>
  lines.map((line) => {
    const [title, when = ""] = line.split("~");
    const date = (when.match(/\d{4}-\d{2}-\d{2}/) || [today()])[0];
    const time = (when.match(/\d{2}:\d{2}/) || [""])[0];
    return { id: `${src}:${title.trim()}:${date}`, src, title: title.trim(), date, time };
  });

// linearOn is false when there is no API key or the request failed.
const parseLinear = (lines = []) => {
  try {
    const { nodes } = JSON.parse(lines.join("")).data.viewer.assignedIssues;
    const linear = nodes.map((n) => ({
      id: "linear:" + n.identifier, src: "linear", title: `${n.identifier} ${n.title}`, url: n.url,
    }));
    return { linear, linearOn: true };
  } catch (err) {
    return { linear: [], linearOn: false };
  }
};

const parseSaved = (lines = []) => {
  try { return JSON.parse(lines.join("\n")); } catch (err) { return {}; }
};

export const parseOutput = (output) => {
  const sections = splitSections(output);
  return {
    items: {
      cal: parseEvents(sections.CAL, "cal"),
      school: parseEvents(sections.SCHOOL, "school"),
      ...parseLinear(sections.LINEAR),
    },
    saved: parseSaved(sections.CFG),
  };
};
