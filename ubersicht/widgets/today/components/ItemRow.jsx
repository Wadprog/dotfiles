import { describe, describeColor } from "../selectors.js";

export const ItemRow = ({ item, checked, done, onChange }) => (
  <label className={"row" + (done ? " done" : "")}>
    <input type="checkbox" checked={checked} onChange={onChange} />
    <div className="txt">
      <div className="t">{item.title}</div>
      <div className={"m" + (done ? "" : describeColor(item))}>{describe(item)}</div>
    </div>
  </label>
);
