import { React } from "uebersicht";
import { Tab } from "../../../lib/components.js";
import { refresh } from "../actions.js";
import { doneCount, todayItems } from "../selectors.js";

const ViewTabs = ({ state, dispatch }) => {
  const tabs = [
    { id: "today", label: `Today ${doneCount(state)}/${todayItems(state).length}` },
    { id: "inbox", label: `Inbox ${state.inbox.length}` },
    { id: "plan", label: "Plan" },
    { id: "week", label: "Week" },
  ];

  return (
    <React.Fragment>
      {tabs.map(({ id, label }) => (
        <Tab key={id} label={label} active={state.view === id}
             onClick={() => dispatch({ type: "VIEW", view: id })} />
      ))}
    </React.Fragment>
  );
};

export const Header = ({ state, dispatch }) => (
  <div className="tabs">
    {state.showSettings
      ? <div className="tab active">Settings</div>
      : <ViewTabs state={state} dispatch={dispatch} />}
    <div className="icons">
      {!state.showSettings && (
        <div className={"icon" + (state.refreshing ? " spin" : "")} title="Refresh"
             onClick={() => refresh(state, dispatch)}>↻</div>
      )}
      {state.showSettings && (
        <div className="icon" title="Close settings" onClick={() => dispatch({ type: "TOGGLE_SETTINGS" })}>✕</div>
      )}
    </div>
  </div>
);
