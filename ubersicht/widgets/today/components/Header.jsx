import { React } from "uebersicht";
import { Tab } from "../../../lib/components.js";
import { refresh } from "../actions.js";
import { doneCount } from "../selectors.js";

const ViewTabs = ({ state, dispatch }) => (
  <React.Fragment>
    <Tab label={`Today (${doneCount(state)}/${state.picks.length})`} active={state.view === "today"}
         onClick={() => dispatch({ type: "VIEW", view: "today" })} />
    <Tab label="Plan" active={state.view === "plan"}
         onClick={() => dispatch({ type: "VIEW", view: "plan" })} />
  </React.Fragment>
);

export const Header = ({ state, dispatch }) => (
  <div className="tabs">
    {state.showSettings
      ? <div className="tab active">Settings</div>
      : <ViewTabs state={state} dispatch={dispatch} />}
    <div className="icons">
      {!state.showSettings && (
        <div className="icon" title="Refresh" onClick={() => refresh(dispatch)}>↻</div>
      )}
      <div className="icon" onClick={() => dispatch({ type: "TOGGLE_SETTINGS" })}>
        {state.showSettings ? "✕" : "⚙︎"}
      </div>
    </div>
  </div>
);
