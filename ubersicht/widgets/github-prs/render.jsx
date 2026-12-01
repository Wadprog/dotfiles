import { Card } from "../../lib/card.js";
import { move } from "./actions.js";
import { Header } from "./components/Header.jsx";
import { PrList } from "./components/PrList.jsx";
import { SettingsPanel } from "./components/SettingsPanel.jsx";
import { MAX_ITEMS } from "./config.js";
import { visiblePrs } from "./selectors.js";

export const render = (state, dispatch) => {
  const { review, mine } = visiblePrs(state);
  const prs = (state.mode === "review" ? review : mine).slice(0, MAX_ITEMS);

  return (
    <Card settings={state} onMove={state.loaded && ((position) => move(state, dispatch, position))}>
      <Header state={state} dispatch={dispatch} reviewCount={review.length} mineCount={mine.length} />
      {state.showSettings
        ? <SettingsPanel state={state} dispatch={dispatch} />
        : <PrList prs={prs} errKind={state.errKind} />}
    </Card>
  );
};
