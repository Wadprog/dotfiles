import { React } from "uebersicht";
import { themeVars } from "../../../lib/theme.js";
import { noticeFor } from "../selectors.js";
import { PanelForm } from "./PanelForm.jsx";
import { PanelItem } from "./PanelItem.jsx";

// A class because closing on Esc needs a listener for as long as the panel is open.
export class InboxPanel extends React.Component {
  constructor(props) {
    super(props);
    this.close = () => this.props.dispatch({ type: "CLOSE_PANEL" });
    this.onKeyDown = (e) => { if (e.key === "Escape") this.close(); };
    this.onBackdrop = (e) => { if (e.target === e.currentTarget) this.close(); };
  }

  componentDidMount() { document.addEventListener("keydown", this.onKeyDown); }
  componentWillUnmount() { document.removeEventListener("keydown", this.onKeyDown); }

  render() {
    const { state, dispatch } = this.props;
    const notice = noticeFor(state);

    return (
      <div className="backdrop" style={themeVars(state)} onClick={this.onBackdrop}>
        <div className={"panel" + (state.busy ? " saving" : "")}>
          <div className="tabs">
            <div className="panel-title">Inbox ({state.inbox.length})</div>
            <div className="icons">
              <div className="icon" title="Close (Esc)" onClick={this.close}>✕</div>
            </div>
          </div>
          {notice && <div className="notice">{notice}</div>}
          <div className="panel-body">
            <PanelForm state={state} dispatch={dispatch} />
            <div className="panel-list">
              {state.inbox.length === 0 && <div className="empty">Inbox zero 🎉</div>}
              {state.inbox.map((item) => (
                <PanelItem key={item.id} item={item} state={state} dispatch={dispatch} />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }
}
