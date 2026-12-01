import { React } from "uebersicht";
import { isPicked } from "../selectors.js";
import { ItemRow } from "./ItemRow.jsx";

const PlanSection = ({ title, items, emptyText, state, dispatch }) => (
  <React.Fragment>
    <div className="section">{title}</div>
    {items.length === 0 && <div className="empty">{emptyText}</div>}
    {items.map((item) => (
      <ItemRow key={item.id} item={item} checked={isPicked(state, item.id)}
               onChange={() => dispatch({ type: "PICK", item })} />
    ))}
  </React.Fragment>
);

export const PlanView = ({ state, dispatch }) => (
  <div className="scroll">
    <PlanSection title="Calendar" items={state.cal} emptyText="No events today"
                 state={state} dispatch={dispatch} />
    <PlanSection title="School (next 14 days)" items={state.school} emptyText="No deadlines coming up"
                 state={state} dispatch={dispatch} />
    <PlanSection title="Linear" items={state.linear}
                 emptyText={state.linearOn ? "No open issues" : "Add your Linear API key to ~/.config/today-widget.env"}
                 state={state} dispatch={dispatch} />
  </div>
);
