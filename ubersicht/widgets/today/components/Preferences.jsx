import { Stepper } from "../../../lib/components.js";

export const Preferences = ({ state, dispatch }) => (
  <div>
    <div className="section">Deadlines ahead</div>
    <Stepper label="" unit={state.leadDays === 1 ? " day" : " days"} value={state.leadDays} min={0} max={14} step={1}
             onChange={(value) => dispatch({ type: "SET", key: "leadDays", value })} />
  </div>
);
