import { React } from "uebersicht";
import { Chip } from "../../../lib/components.js";
import { schedule } from "../actions.js";
import { dayLabel, today, weekDays } from "../dates.js";
import { describe, describeColor, isDone, isPicked, scheduledDay, tasksOn } from "../selectors.js";

const DayButtons = ({ item, days, state, dispatch }) => (
  <div className="chips days">
    <Chip label={isPicked(state, item.id) ? "✓ Today" : "Today"} active={isPicked(state, item.id)}
          onClick={() => dispatch({ type: "PICK", item })} />
    {days.map((day) => (
      <Chip key={day} label={dayLabel(day)} onClick={() => schedule(state, dispatch, item, day)} />
    ))}
  </div>
);

const PlanItem = ({ item, days, state, dispatch }) => (
  <div className={"plan-item" + (state.busy ? " off" : "")}>
    <div className="row" onClick={() => dispatch({ type: "PLANNING", id: item.id })}>
      <div className="txt">
        <div className="t">{isPicked(state, item.id) ? "✓ " : ""}{item.title}</div>
        <div className="m">
          <span className={describeColor(item)}>{describe(item)}</span>
          {scheduledDay(state, item) && (
            <span className="text-info"> · on {dayLabel(scheduledDay(state, item))}</span>
          )}
        </div>
      </div>
    </div>
    {state.planning === item.id && <DayButtons item={item} days={days} state={state} dispatch={dispatch} />}
  </div>
);

const PlanSection = ({ title, items, emptyText, emptyColor = "", ...rest }) => (
  <React.Fragment>
    <div className="section">{title}</div>
    {items.length === 0 && <div className={"empty" + emptyColor}>{emptyText}</div>}
    {items.map((item) => <PlanItem key={item.id} item={item} {...rest} />)}
  </React.Fragment>
);

const ScheduledDay = ({ day, state }) => {
  const tasks = tasksOn(state, day);

  return (
    <div className="due">
      <div className="m day">{dayLabel(day)}</div>
      <div className="txt">
        {tasks.length === 0 && <div className="m">–</div>}
        {tasks.map((t) => (
          <div key={t.id} className={"t" + (isDone(state, t) ? " struck" : "")}>{t.title}</div>
        ))}
      </div>
    </div>
  );
};

export const PlanView = ({ state, dispatch }) => {
  const week = weekDays(state.weekOffset);
  const days = week.filter((day) => day >= today());
  const shared = { days, state, dispatch };

  return (
    <div>
      <div className="chips">
        {[0, 1].map((offset) => (
          <Chip key={offset} label={`${dayLabel(weekDays(offset)[0])} – ${dayLabel(weekDays(offset)[6])}`}
                active={state.weekOffset === offset} onClick={() => dispatch({ type: "WEEK", offset })} />
        ))}
      </div>
      <div className="scroll">
        <PlanSection title="Inbox" items={state.inbox} emptyText="Inbox zero 🎉" emptyColor=" text-success" {...shared} />
        <PlanSection title="Linear" items={state.linear}
                     emptyText={state.linearOn ? "No open issues" : "Add your Linear API key to ~/.config/today-widget.env"}
                     {...shared} />
        <div className="section">Scheduled</div>
        {week.map((day) => <ScheduledDay key={day} day={day} state={state} />)}
      </div>
    </div>
  );
};
