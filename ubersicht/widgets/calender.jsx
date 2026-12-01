import { Card } from "../lib/card.js";
import { Notice } from "../lib/components.js";
import { ICAL_BUDDY, configPath } from "../lib/settings.js";
import { saveConfig } from "../lib/storage.js";

export { className } from "../styles/calender.js";

const CFG = configPath("calender-widget.json");
const SPLIT = "##CFG";

export const command = `
${ICAL_BUDDY} -nc -iep 'title,datetime' -b '• ' eventsToday 2>/dev/null || echo "error:"
echo "${SPLIT}"; cat "${CFG}" 2>/dev/null
`;

export const refreshFrequency = 600000; // every 10 minutes

// Top-left by default; y counts from the bottom.
export const initialState = { events: "", failed: false, loaded: false, x: 40, y: window.innerHeight - 140 };

const parsePosition = (text) => {
  try {
    const { x, y } = JSON.parse(text);
    return typeof x === "number" && typeof y === "number" ? { x, y } : {};
  } catch (err) {
    return {};
  }
};

const applyOutput = ({ error, output }, prev) => {
  const [events, config] = (output || "").split(SPLIT + "\n");
  if (error || config === undefined) return { ...prev, failed: true };

  const failed = events.trim() === "error:";
  return {
    ...prev, failed, loaded: true,
    events: failed ? prev.events : events.trim(), // keep the last good list on screen
    ...(prev.loaded ? {} : parsePosition(config)),
  };
};

export const updateState = (event, prev) => {
  if (event.type !== "MOVED") return applyOutput(event, prev);
  saveConfig(CFG, { x: event.x, y: event.y });
  return { ...prev, x: event.x, y: event.y };
};

export const render = (state, dispatch) => (
  <Card position={state} onMove={state.loaded && ((position) => dispatch({ type: "MOVED", ...position }))}>
    <div className="heading">Today</div>
    {state.failed && <Notice level="danger" text="Couldn't read your calendar. Retrying in a few minutes…" />}
    <div className="events">{state.events || (state.failed ? "" : "Nothing scheduled")}</div>
  </Card>
);
