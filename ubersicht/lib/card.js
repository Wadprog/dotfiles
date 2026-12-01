import { React } from "uebersicht";
import { ContextMenu } from "./menu.js";
import { dropPosition } from "./position.js";
import { Page } from "./page.js";
import { ThemePicker } from "./components.js";
import { cardPosition, themeVars } from "./theme.js";
import { DEFAULT_THEME, loadTheme, onThemeChange, saveTheme } from "./themeStore.js";

const PRIMARY_BUTTON = 0;

// The floating card of a widget, with the theme shared by every widget.
//
//   position     { x, y }
//   onMove       called with { x, y } after a drag; adds the grip. The card stays in
//                place while a ghost follows the mouse until it is dropped.
//   preferences  the widget's own settings, if it has any
//   overlay      themed content outside the card, such as a large panel
//
// Right-clicking offers Preferences (if given) and Theme.
export class Card extends React.Component {
  constructor(props) {
    super(props);
    this.state = { ghost: null, menuAt: null, page: null, theme: DEFAULT_THEME };
    this.onContextMenu = this.onContextMenu.bind(this);
    this.closeMenu = () => this.setState({ menuAt: null });
    this.closePage = () => this.setState({ page: null });
    this.setCard = (element) => { this.card = element; };
    this.onGrip = this.onGrip.bind(this);
    this.onMouseMove = this.onMouseMove.bind(this);
    this.onMouseUp = this.onMouseUp.bind(this);
    this.onKeyDown = this.onKeyDown.bind(this);
  }

  componentDidMount() {
    this.keepTopVisible();
    const show = (theme) => this.setState({ theme });
    let changed = false;
    this.stopTheme = onThemeChange((theme) => {
      changed = true;
      show(theme);
    });
    // A change made while the file was being read is newer than the file.
    loadTheme().then((theme) => { if (theme && !changed && this.stopTheme) show(theme); });
  }
  componentDidUpdate() { this.keepTopVisible(); }
  componentWillUnmount() {
    this.stopListening();
    this.stopTheme();
    this.stopTheme = null;
  }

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
    if (!this.drag) this.setState({ menuAt: { x: e.clientX, y: e.clientY } });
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

  menuItems() {
    const open = (page) => () => this.setState({ page });
    return [
      this.props.preferences && { label: "Preferences", onSelect: open("preferences") },
      { label: "Theme", onSelect: open("theme") },
    ].filter(Boolean);
  }

  content() {
    const { preferences, children } = this.props;
    const { page, theme } = this.state;

    if (page === "theme") {
      return (
        <Page title="Theme" onClose={this.closePage}>
          <ThemePicker flavor={theme.flavor} accent={theme.accent}
                       onFlavor={(flavor) => saveTheme({ ...theme, flavor })}
                       onAccent={(accent) => saveTheme({ ...theme, accent })} />
        </Page>
      );
    }
    if (page === "preferences" && preferences) {
      return <Page title="Preferences" onClose={this.closePage}>{preferences}</Page>;
    }
    return children;
  }

  render() {
    const { position, onMove, overlay } = this.props;
    const { ghost, menuAt, theme } = this.state;

    return (
      <div className="themed" style={themeVars(theme)}>
        <div className="card" style={cardPosition(position)} ref={this.setCard} onContextMenu={this.onContextMenu}>
          {onMove && <div className="grip" title="Drag to move" onMouseDown={this.onGrip}>⠿</div>}
          {this.content()}
        </div>
        {overlay}
        {ghost && (
          <div className="drag-layer">
            <div className="ghost" style={ghost} />
          </div>
        )}
        {menuAt && (
          <ContextMenu x={menuAt.x} y={menuAt.y} items={this.menuItems()} onClose={this.closeMenu} />
        )}
      </div>
    );
  }
}
