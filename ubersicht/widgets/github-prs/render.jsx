import { Card } from "../../lib/card.js";
import { move } from "./actions.js";
import { Header } from "./components/Header.jsx";
import { Preferences } from "./components/Preferences.jsx";
import { PrList } from "./components/PrList.jsx";
import { MAX_ITEMS } from "./config.js";
import { visiblePrs } from "./selectors.js";

export const render = (state, dispatch) => {
  const { review, mine } = visiblePrs(state);
  const prs = (state.mode === "review" ? review : mine).slice(0, MAX_ITEMS);

  // Saving before the settings are loaded would overwrite them.
  const whenLoaded = state.loaded ? {
    onMove: (position) => move(state, dispatch, position),
    preferences: <Preferences state={state} dispatch={dispatch} />,
  } : {};

  return (
    <Card position={state} {...whenLoaded}>
      <Header state={state} dispatch={dispatch} reviewCount={review.length} mineCount={mine.length} />
      <PrList prs={prs} errKind={state.errKind} />
    </Card>
  );
};
