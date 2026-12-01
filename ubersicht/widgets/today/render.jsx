import { cardStyle } from "../../lib/theme.js";
import { Header } from "./components/Header.jsx";
import { PlanView } from "./components/PlanView.jsx";
import { SettingsPanel } from "./components/SettingsPanel.jsx";
import { TodayView } from "./components/TodayView.jsx";

const currentView = ({ showSettings, view }) => {
  if (showSettings) return SettingsPanel;
  return view === "today" ? TodayView : PlanView;
};

export const render = (state, dispatch) => {
  const View = currentView(state);

  return (
    <div className="card" style={cardStyle(state)}>
      <Header state={state} dispatch={dispatch} />
      <View state={state} dispatch={dispatch} />
    </div>
  );
};
