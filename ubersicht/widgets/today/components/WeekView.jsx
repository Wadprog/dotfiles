import { Notice } from "../../../lib/components.js";
import { regenerate } from "../actions.js";

// Enough markdown for the review: bullets and **bold**. React escapes the text.
const Line = ({ text }) => (
  <div className="note-line">
    {text.replace(/^[-*] /, "• ").split("**").map((part, i) => (
      i % 2 ? <b key={i}>{part}</b> : <span key={i}>{part}</span>
    ))}
  </div>
);

export const WeekView = ({ state, dispatch }) => {
  const { review, reviewStatus } = state;
  const running = reviewStatus === "running";
  const error = reviewStatus.startsWith("error: ") ? reviewStatus.slice(7) : "";
  const lines = review.body.split("\n").filter((l) => l.trim());

  return (
    <div>
      <div className="section">{review.generated ? `Generated ${review.generated}` : "Weekly review"}</div>
      {error && <Notice level="danger" text={error} />}
      <div className="scroll">
        {lines.length === 0 && <div className="empty">No review yet. One is written every Sunday at 3 p.m.</div>}
        {lines.map((text, i) => <Line key={i} text={text} />)}
      </div>
      <div className={"button" + (running ? " off" : "")} onClick={() => regenerate(state, dispatch)}>
        {running ? "Writing…" : "Regenerate"}
      </div>
    </div>
  );
};
