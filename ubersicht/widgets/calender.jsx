import { ICAL_BUDDY } from "../lib/settings.js";

export { className } from "../styles/calender.js";

export const command =
  `${ICAL_BUDDY} -nc -iep 'title,datetime' -b '• ' eventsToday`;

export const refreshFrequency = 600000; // every 10 minutes

export const render = ({ output }) => (
  <div>
    <h3 style={{ margin: "0 0 8px" }}>Today</h3>
    {output || "Nothing scheduled"}
  </div>
);
