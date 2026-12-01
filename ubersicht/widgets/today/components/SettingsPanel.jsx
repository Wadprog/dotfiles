import { PositionPicker, Stepper, ThemePicker } from "../../../lib/components.js";

export const SettingsPanel = ({ state, dispatch }) => {
  const { leadDays, flavor, accent, x, y } = state;
  const set = (key, value) => dispatch({ type: "SET", key, value });

  return (
    <div>
      <div className="section">Show school deadlines ahead</div>
      <Stepper label="" unit={leadDays === 1 ? " day" : " days"} value={leadDays} min={0} max={14} step={1}
               onChange={(v) => set("leadDays", v)} />
      <ThemePicker flavor={flavor} accent={accent}
                   onFlavor={(v) => set("flavor", v)} onAccent={(v) => set("accent", v)} />
      <PositionPicker x={x} y={y} onChange={set} />
    </div>
  );
};
