import { Tab } from "../../../lib/components.js";
import { refresh } from "../actions.js";

export const Header = ({ state, dispatch, reviewCount, mineCount }) => (
  <div className="tabs">
    <Tab label={`To review (${reviewCount})`} active={state.mode === "review"}
         onClick={() => dispatch({ type: "MODE", mode: "review" })} />
    <Tab label={`Mine (${mineCount})`} active={state.mode === "mine"}
         onClick={() => dispatch({ type: "MODE", mode: "mine" })} />
    <div className="icons">
      <div className={"icon" + (state.refreshing ? " spin" : "")} title="Refresh"
           onClick={() => refresh(state, dispatch)}>↻</div>
    </div>
  </div>
);
