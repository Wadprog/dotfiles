import { toggleRepo } from "../actions.js";
import { knownRepos } from "../selectors.js";

export const Preferences = ({ state, dispatch }) => {
  const repos = knownRepos(state);

  return (
    <div>
      <div className="section">Repositories</div>
      <div className="list">
        {repos.length === 0 && <div className="empty">No repos found yet</div>}
        {repos.map((repo) => (
          <label className="check" key={repo}>
            <input type="checkbox" checked={state.selected.includes(repo)}
                   onChange={() => toggleRepo(state, dispatch, repo)} />
            {repo}
          </label>
        ))}
      </div>
    </div>
  );
};
