import { React } from "uebersicht";
import { Card } from "../../lib/card.js";
import { Header } from "./components/Header.jsx";
import { InboxPanel } from "./components/InboxPanel.jsx";
import { InboxView } from "./components/InboxView.jsx";
import { PlanView } from "./components/PlanView.jsx";
import { SettingsPanel } from "./components/SettingsPanel.jsx";
import { TodayView } from "./components/TodayView.jsx";
import { WeekView } from "./components/WeekView.jsx";
import { noticeFor } from "./selectors.js";

const VIEWS = { today: TodayView, inbox: InboxView, plan: PlanView, week: WeekView };

export const render = (state, dispatch) => {
  const View = state.showSettings ? SettingsPanel : VIEWS[state.view];
  const notice = noticeFor(state);

  const menu = [{
    label: state.showSettings ? "Close settings" : "Edit widget",
    onSelect: () => dispatch({ type: "TOGGLE_SETTINGS" }),
  }];

  return (
    <React.Fragment>
      <Card settings={state} menu={menu}
            onMove={state.loaded && ((position) => dispatch({ type: "MOVED", ...position }))}>
        <Header state={state} dispatch={dispatch} />
        {notice && <div className="notice">{notice}</div>}
        <View state={state} dispatch={dispatch} />
      </Card>
      {state.panelOpen && <InboxPanel state={state} dispatch={dispatch} />}
    </React.Fragment>
  );
};
