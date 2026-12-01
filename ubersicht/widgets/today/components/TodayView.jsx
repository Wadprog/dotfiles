import { dueLabel } from "../dates.js";
import { dueSoon, isDone } from "../selectors.js";
import { ItemRow } from "./ItemRow.jsx";

const DueRow = ({ item }) => (
  <div className={"due" + (item.days <= 1 ? " urgent" : "")}>
    <div className="t">{item.title}</div>
    <div className="m">{dueLabel(item.days)}</div>
  </div>
);

const DueSoon = ({ items }) => (
  <div>
    <div className="section">Due soon</div>
    {items.map((item) => <DueRow key={item.id} item={item} />)}
  </div>
);

export const TodayView = ({ state, dispatch }) => {
  const due = dueSoon(state);

  return (
    <div className="scroll">
      {due.length > 0 && <DueSoon items={due} />}
      <div className="section">Today</div>
      {state.picks.length === 0 && <div className="empty">Nothing picked yet. Open Plan to choose.</div>}
      {state.picks.map((item) => {
        const done = isDone(state, item.id);
        return (
          <ItemRow key={item.id} item={item} checked={done} done={done}
                   onChange={() => dispatch({ type: "DONE", id: item.id })} />
        );
      })}
    </div>
  );
};
