import { capture } from "../actions.js";
import { today } from "../dates.js";
import { describe, describeColor } from "../selectors.js";

const CaptureForm = ({ state, dispatch }) => {
  const set = (key) => (e) => dispatch({ type: "DRAFT", key, value: e.target.value });
  const onKeyDown = (e) => { if (e.key === "Enter") capture(state, dispatch); };

  return (
    <div className="capture">
      <input className="field" type="text" placeholder="What's on your mind?" value={state.draft}
             onChange={set("draft")} onKeyDown={onKeyDown} />
      <div className="capture-row">
        <input className="field" type="date" title="Due date (optional)" min={today()} value={state.draftDue}
               onChange={set("draftDue")} onKeyDown={onKeyDown} />
        <div className={"button" + (state.busy ? " off" : "")} onClick={() => capture(state, dispatch)}>
          {state.busy ? "Saving…" : "Add"}
        </div>
      </div>
    </div>
  );
};

export const InboxView = ({ state, dispatch }) => (
  <div>
    <CaptureForm state={state} dispatch={dispatch} />
    <div className="inbox-head">
      <div className="section">Inbox</div>
      <div className="chip" title="Open the large panel" onClick={() => dispatch({ type: "OPEN_PANEL" })}>Expand ⤢</div>
    </div>
    <div className="scroll">
      {state.inbox.length === 0 && <div className="empty text-success">Inbox zero 🎉</div>}
      {state.inbox.map((item) => (
        <div className="due" key={item.id}>
          <div className="t">{item.title}</div>
          <div className={"m" + describeColor(item)}>{item.date ? describe(item).replace("Inbox · ", "") : ""}</div>
        </div>
      ))}
    </div>
  </div>
);
