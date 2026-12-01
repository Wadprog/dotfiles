import { React } from "uebersicht";
import { cardStyle } from "../../lib/theme.js";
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

  return (
    <React.Fragment>
      <div className="card" style={cardStyle(state)}>
        <Header state={state} dispatch={dispatch} />
        {notice && <div className="notice">{notice}</div>}
        <View state={state} dispatch={dispatch} />
      </div>
      {state.panelOpen && <InboxPanel state={state} dispatch={dispatch} />}
    </React.Fragment>
  );
};
