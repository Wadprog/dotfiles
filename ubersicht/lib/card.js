import { React } from "uebersicht";
import { ContextMenu } from "./menu.js";
import { dropPosition } from "./position.js";
import { cardStyle, themeVars } from "./theme.js";

const PRIMARY_BUTTON = 0;

// The floating card of a widget. With onMove({ x, y }) it gets a grip to drag it:
// the card stays in place and a ghost follows the mouse until it is dropped.
// With menu [{ label, onSelect }] it gets a right-click menu.
export class Card extends React.Component {
  constructor(props) {
    super(props);
    this.state = { ghost: null, menuAt: null };
    this.onContextMenu = this.onContextMenu.bind(this);
    this.closeMenu = () => this.setState({ menuAt: null });
    this.setCard = (element) => { this.card = element; };
    this.onGrip = this.onGrip.bind(this);
    this.onMouseMove = this.onMouseMove.bind(this);
    this.onMouseUp = this.onMouseUp.bind(this);
    this.onKeyDown = this.onKeyDown.bind(this);
  }

  componentDidMount() { this.keepTopVisible(); }
  componentDidUpdate() { this.keepTopVisible(); }
  componentWillUnmount() { this.stopListening(); }

  // The card grows upwards from its bottom edge. If its content gets too tall, or
  // the screen smaller, shift it down so the grip stays reachable.
  keepTopVisible() {
    this.card.style.marginBottom = "0px";
    const { top } = this.card.getBoundingClientRect();
    if (top < 0) this.card.style.marginBottom = `${Math.floor(top)}px`;
  }

  startListening() {
    window.addEventListener("mousemove", this.onMouseMove);
    window.addEventListener("mouseup", this.onMouseUp);
    window.addEventListener("keydown", this.onKeyDown);
  }

  stopListening() {
    window.removeEventListener("mousemove", this.onMouseMove);
    window.removeEventListener("mouseup", this.onMouseUp);
    window.removeEventListener("keydown", this.onKeyDown);
    this.drag = null;
  }

  onGrip(e) {
    // Ctrl-click is a right-click on a Mac.
    if (e.button !== PRIMARY_BUTTON || e.ctrlKey || this.drag) return;
    e.preventDefault(); // no text selection while dragging
    const { left, top, width, height } = this.card.getBoundingClientRect();
    this.drag = { startX: e.clientX, startY: e.clientY, left, top, width, height, moved: false };
    this.startListening();
    this.setState({ ghost: { left, top, width, height } });
  }

  onContextMenu(e) {
    e.preventDefault();
    if (this.props.menu && !this.drag) this.setState({ menuAt: { x: e.clientX, y: e.clientY } });
  }

  ghostAt(e) {
    const { startX, startY, left, top, width, height } = this.drag;
    return { left: left + e.clientX - startX, top: top + e.clientY - startY, width, height };
  }

  onMouseMove(e) {
    // The button was released where this window couldn't see it.
    if (e.buttons === 0) {
      this.endDrag();
      return;
    }
    this.drag.moved = true;
    this.setState({ ghost: this.ghostAt(e) });
  }

  onMouseUp(e) {
    if (e.button !== PRIMARY_BUTTON) return;
    const position = this.drag.moved ? dropPosition(this.ghostAt(e)) : null;
    this.endDrag();
    if (position && this.props.onMove) this.props.onMove(position);
  }

  onKeyDown(e) {
    if (e.key === "Escape") this.endDrag();
  }

  endDrag() {
    this.stopListening();
    this.setState({ ghost: null });
  }

  render() {
    const { settings, onMove, menu, children } = this.props;
    const { ghost, menuAt } = this.state;

    return (
      <React.Fragment>
        <div className="card" style={cardStyle(settings)} ref={this.setCard} onContextMenu={this.onContextMenu}>
          {onMove && <div className="grip" title="Drag to move" onMouseDown={this.onGrip}>⠿</div>}
          {children}
        </div>
        {ghost && (
          <div className="drag-layer" style={themeVars(settings)}>
            <div className="ghost" style={ghost} />
          </div>
        )}
        {menuAt && menu && (
          <ContextMenu x={menuAt.x} y={menuAt.y} items={menu} settings={settings} onClose={this.closeMenu} />
        )}
      </React.Fragment>
    );
  }
}
