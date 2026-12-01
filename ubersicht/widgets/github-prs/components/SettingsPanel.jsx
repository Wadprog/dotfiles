import { ThemePicker } from "../../../lib/components.js";
import { save } from "../actions.js";
import { knownRepos } from "../selectors.js";

const ThemeSettings = ({ state, dispatch }) => (
  <div>
    <ThemePicker flavor={state.flavor} accent={state.accent}
                 onFlavor={(flavor) => dispatch({ type: "FLAVOR", flavor })}
                 onAccent={(accent) => dispatch({ type: "ACCENT", accent })} />
  </div>
);

const RepoSettings = ({ state, dispatch }) => {
  const repos = knownRepos(state);

  return (
    <div>
      <div className="section">Repositories</div>
      <div className="list">
        {repos.length === 0 && <div className="empty">No repos found yet</div>}
        {repos.map((repo) => (
          <label className="check" key={repo}>
            <input type="checkbox" checked={state.selected.includes(repo)}
                   onChange={() => dispatch({ type: "TOGGLE_REPO", repo })} />
            {repo}
          </label>
        ))}
      </div>
    </div>
  );
};

export const SettingsPanel = ({ state, dispatch }) => (
  <div>
    {state.settingsTab === "theme" && <ThemeSettings state={state} dispatch={dispatch} />}
    {state.settingsTab === "repos" && <RepoSettings state={state} dispatch={dispatch} />}
    <div className="save" onClick={() => save(state, dispatch)}>Save</div>
  </div>
);
