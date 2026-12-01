import { React } from "uebersicht";
import { COLOR_ROLES } from "./settings.js";
import { FLAVORS, FLAVOR_LABELS, palette } from "./theme.js";

export const Tab = ({ label, active, onClick }) => (
  <div className={"tab" + (active ? " active" : "")} onClick={onClick}>{label}</div>
);

export const Chip = ({ label, active, onClick }) => (
  <div className={"chip" + (active ? " active" : "")} onClick={onClick}>{label}</div>
);

export const Stepper = ({ label, value, min, max, step, unit, onChange }) => (
  <div className="ctl">
    <div className="label">{label}</div>
    <div className="nudge" onClick={() => onChange(Math.max(min, value - step))}>−</div>
    <div className="nudge" onClick={() => onChange(Math.min(max, value + step))}>+</div>
    <div className="val">{value}{unit}</div>
  </div>
);

// level is "danger" or "warning".
export const Notice = ({ level, text }) => <div className={"notice " + level}>{text}</div>;

const ColorRow = ({ label, colors, selected, onSelect }) => (
  <div className="color-row">
    <div className="color-label">{label}</div>
    <div className="swatches">
      {Object.entries(colors).map(([name, hex]) => (
        <div key={name} title={name} className={"swatch" + (selected === name ? " active" : "")}
             style={{ background: hex }} onClick={() => onSelect(name)} />
      ))}
    </div>
  </div>
);

export const ThemePicker = ({ theme, onChange }) => (
  <React.Fragment>
    <div className="section">Flavour</div>
    <div className="chips">
      {Object.keys(FLAVORS).map((f) => (
        <Chip key={f} label={FLAVOR_LABELS[f]} active={theme.flavor === f} onClick={() => onChange("flavor", f)} />
      ))}
    </div>
    <div className="section">Colors</div>
    {COLOR_ROLES.map(({ key, label }) => (
      <ColorRow key={key} label={label} colors={palette(theme.flavor).accents} selected={theme[key]}
                onSelect={(name) => onChange(key, name)} />
    ))}
  </React.Fragment>
);
