export const command =
  "/opt/homebrew/bin/icalBuddy -nc -iep 'title,datetime' -b '• ' eventsToday";

export const refreshFrequency = 600000; // every 10 minutes

export const className = `
  top: 40px;
  left: 40px;
  max-width: 420px;
  padding: 16px 20px;
  border-radius: 12px;
  background: rgba(0, 0, 0, 0.45);
  color: white;
  font-family: -apple-system, sans-serif;
  font-size: 15px;
  white-space: pre-wrap;
`;

export const render = ({ output }) => (
  <div>
    <h3 style={{ margin: "0 0 8px" }}>Today</h3>
    {output || "Nothing scheduled"}
  </div>
);
