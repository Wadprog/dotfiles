import { completeItem, deleteItem, openItem } from "../actions.js";
import { daysUntil, dueColor, dueLabel } from "../dates.js";
import { preview } from "../notes.js";

const Actions = ({ item, state, dispatch }) => {
  const confirming = state.confirmDelete === item.id;

  return (
    <div className="item-actions">
      <div className="chip" onClick={() => openItem(state, dispatch, item)}>Open in Reminders</div>
      <div className="chip complete" onClick={() => completeItem(state, dispatch, item)}>Complete</div>
      <div className={"chip" + (confirming ? " active" : "")} onClick={() => deleteItem(state, dispatch, item)}>
        {confirming ? "Delete?" : "Delete"}
      </div>
    </div>
  );
};

export const PanelItem = ({ item, state, dispatch }) => {
  const expanded = state.expandedItem === item.id;

  return (
    <div className="item">
      <div className="item-head" onClick={() => dispatch({ type: "EXPAND_ITEM", id: item.id })}>
        <div className="item-title">{item.title}</div>
        {item.tag && <div className="m text-info">#{item.tag}</div>}
        {item.date && <div className={"m" + dueColor(daysUntil(item.date))}>{dueLabel(daysUntil(item.date))}</div>}
      </div>
      {item.notes && (
        <div className={"item-notes" + (expanded ? " full" : "")}
             onClick={expanded ? undefined : () => dispatch({ type: "EXPAND_ITEM", id: item.id })}>
          {expanded ? item.notes : preview(item.notes)}
        </div>
      )}
      <Actions item={item} state={state} dispatch={dispatch} />
    </div>
  );
};
