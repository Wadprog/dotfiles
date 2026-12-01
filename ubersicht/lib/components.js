import { React } from "uebersicht";
import { FLAVORS, FLAVOR_LABELS, maxX, maxY, palette } from "./theme.js";

export const Tab = ({ label, active, onClick }) => (
  <div className={"tab" + (active ? " active" : "")} onClick={onClick}>{label}</div>
);

export const Chip = ({ label, active, onClick }) => (
  <div className={"chip" + (active ? " active" : "")} onClick={onClick}>{label}</div>
);

export const Stepper = ({ label, value, min, max, step, unit, slider, onChange }) => (
  <div className="ctl">
    <div className="label">{label}</div>
    <div className="nudge" onClick={() => onChange(Math.max(min, value - step))}>−</div>
    {slider && <input type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} />}
    <div className="nudge" onClick={() => onChange(Math.min(max, value + step))}>+</div>
    <div className="val">{value}{unit}</div>
  </div>
);

export const ThemePicker = ({ flavor, accent, onFlavor, onAccent }) => (
  <React.Fragment>
    <div className="section">Flavour</div>
    <div className="chips">
      {Object.keys(FLAVORS).map((f) => (
        <Chip key={f} label={FLAVOR_LABELS[f]} active={flavor === f} onClick={() => onFlavor(f)} />
      ))}
    </div>
    <div className="section">Accent</div>
    <div className="swatches">
      {Object.entries(palette(flavor).accents).map(([name, hex]) => (
        <div key={name} title={name} className={"swatch" + (accent === name ? " active" : "")}
             style={{ background: hex }} onClick={() => onAccent(name)} />
      ))}
    </div>
  </React.Fragment>
);

export const PositionPicker = ({ x, y, onChange }) => (
  <React.Fragment>
    <div className="section">Position</div>
    <Stepper label="X" slider unit="px" value={x} min={0} max={maxX()} step={5} onChange={(v) => onChange("x", v)} />
    <Stepper label="Y" slider unit="px" value={y} min={0} max={maxY()} step={5} onChange={(v) => onChange("y", v)} />
  </React.Fragment>
);
