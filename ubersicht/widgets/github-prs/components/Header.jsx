import { React } from "uebersicht";
import { Chip, Tab } from "../../../lib/components.js";
import { refresh } from "../actions.js";

const SETTINGS_TABS = [
  { id: "theme", label: "Theme" },
  { id: "repos", label: "Repos" },
  { id: "position", label: "Position" },
];

const SettingsTabs = ({ current, dispatch }) => (
  <div className="chips">
    {SETTINGS_TABS.map(({ id, label }) => (
      <Chip key={id} label={label} active={current === id}
            onClick={() => dispatch({ type: "SETTINGS_TAB", tab: id })} />
    ))}
  </div>
);

const PrTabs = ({ mode, reviewCount, mineCount, dispatch }) => (
  <React.Fragment>
    <Tab label={`To review (${reviewCount})`} active={mode === "review"}
         onClick={() => dispatch({ type: "MODE", mode: "review" })} />
    <Tab label={`Mine (${mineCount})`} active={mode === "mine"}
         onClick={() => dispatch({ type: "MODE", mode: "mine" })} />
  </React.Fragment>
);

export const Header = ({ state, dispatch, reviewCount, mineCount }) => {
  const { mode, refreshing, settingsTab, showSettings } = state;

  return (
    <div className="tabs">
      {showSettings
        ? <SettingsTabs current={settingsTab} dispatch={dispatch} />
        : <PrTabs mode={mode} reviewCount={reviewCount} mineCount={mineCount} dispatch={dispatch} />}
      <div className="icons">
        {!showSettings && (
          <div className={"icon" + (refreshing ? " spin" : "")} title="Refresh"
               onClick={() => refresh(state, dispatch)}>↻</div>
        )}
        <div className="icon" title="Settings" onClick={() => dispatch({ type: "TOGGLE_SETTINGS" })}>
          {showSettings ? "✕" : "⚙︎"}
        </div>
      </div>
    </div>
  );
};
