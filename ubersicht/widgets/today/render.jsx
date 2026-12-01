import { Card } from "../../lib/card.js";
import { Notice } from "../../lib/components.js";
import { Header } from "./components/Header.jsx";
import { InboxPanel } from "./components/InboxPanel.jsx";
import { InboxView } from "./components/InboxView.jsx";
import { PlanView } from "./components/PlanView.jsx";
import { Preferences } from "./components/Preferences.jsx";
import { TodayView } from "./components/TodayView.jsx";
import { WeekView } from "./components/WeekView.jsx";
import { noticeFor } from "./selectors.js";

const VIEWS = { today: TodayView, inbox: InboxView, plan: PlanView, week: WeekView };

export const render = (state, dispatch) => {
  const View = VIEWS[state.view];
  const notice = noticeFor(state);

  // Saving before the settings are loaded would overwrite them.
  const whenLoaded = state.loaded ? {
    onMove: (position) => dispatch({ type: "MOVED", ...position }),
    preferences: <Preferences state={state} dispatch={dispatch} />,
  } : {};

  return (
    <Card position={state} {...whenLoaded}
          overlay={state.panelOpen && <InboxPanel state={state} dispatch={dispatch} />}>
      <Header state={state} dispatch={dispatch} />
      {notice && <Notice {...notice} />}
      <View state={state} dispatch={dispatch} />
    </Card>
  );
};
