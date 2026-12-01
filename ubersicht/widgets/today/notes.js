// EventKit has no tags, so a tag is kept as the last line of the notes: "#tag".
const TAG_LINE = /(?:^|\n)\s*#([^\s#]+)\s*$/;

export const cleanTag = (tag) => tag.trim().replace(/^#+/, "").trim().replace(/[\s#]+/g, "-");

export const joinNotes = (body, tag) =>
  [body.trim(), cleanTag(tag) && "#" + cleanTag(tag)].filter(Boolean).join("\n\n");

export const splitNotes = (raw) => {
  const text = raw || "";
  const match = text.match(TAG_LINE);
  return match
    ? { notes: text.slice(0, match.index).trim(), tag: match[1] }
    : { notes: text.trim(), tag: "" };
};

const PREVIEW_LENGTH = 120;

export const preview = (notes) => {
  const line = notes.replace(/\s+/g, " ");
  return line.length > PREVIEW_LENGTH ? line.slice(0, PREVIEW_LENGTH).trimEnd() + "…" : line;
};
