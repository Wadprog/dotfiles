import { React } from "uebersicht";
import { themeVars } from "./theme.js";

const WIDTH = 160;
const ITEM_HEIGHT = 32;
const PADDING = 12;

// A right-click menu. Closes on a choice, a click elsewhere or Esc.
export class ContextMenu extends React.Component {
  constructor(props) {
    super(props);
    this.onKeyDown = (e) => { if (e.key === "Escape") this.props.onClose(); };
    this.onOutside = (e) => { if (e.target === e.currentTarget) this.props.onClose(); };
  }

  componentDidMount() { window.addEventListener("keydown", this.onKeyDown); }
  componentWillUnmount() { window.removeEventListener("keydown", this.onKeyDown); }

  render() {
    const { x, y, items, settings, onClose } = this.props;
    const height = items.length * ITEM_HEIGHT + PADDING;
    const style = {
      width: WIDTH,
      left: Math.max(0, Math.min(x, window.innerWidth - WIDTH)),
      top: Math.max(0, Math.min(y, window.innerHeight - height)),
    };

    return (
      <div className="menu-layer" style={themeVars(settings)} onMouseDown={this.onOutside}>
        <div className="menu" style={style}>
          {items.map(({ label, onSelect }) => (
            <div key={label} className="menu-item" onClick={() => { onClose(); onSelect(); }}>{label}</div>
          ))}
        </div>
      </div>
    );
  }
}
