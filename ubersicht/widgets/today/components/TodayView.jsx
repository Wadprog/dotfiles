import { toggleDone } from "../actions.js";
import { dueLabel } from "../dates.js";
import { deadlines, deadlinesLabel, isDone, todayItems } from "../selectors.js";
import { ItemRow } from "./ItemRow.jsx";

const DueRow = ({ item }) => (
  <div className={"due" + (item.days <= 1 ? " urgent" : "")}>
    <div className="t">{item.title}</div>
    <div className="m">{dueLabel(item.days)}</div>
  </div>
);

const Deadlines = ({ state }) => {
  const items = deadlines(state);

  return (
    <div>
      <div className="section">{deadlinesLabel(state)}</div>
      {items.length === 0 && <div className="empty">Nothing due</div>}
      {items.map((item) => <DueRow key={item.id} item={item} />)}
    </div>
  );
};

export const TodayView = ({ state, dispatch }) => {
  const items = todayItems(state);

  return (
    <div className="scroll">
      <Deadlines state={state} />
      <div className="section">Today</div>
      {items.length === 0 && <div className="empty">Nothing for today. Open Plan to choose.</div>}
      {items.map((item) => {
        const done = isDone(state, item);
        return (
          <ItemRow key={item.id} item={item} checked={done} done={done}
                   onChange={() => toggleDone(state, dispatch, item)} />
        );
      })}
    </div>
  );
};
