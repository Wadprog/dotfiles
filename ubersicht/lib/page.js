import { React } from "uebersicht";

// A settings page shown in place of a widget's content.
export const Page = ({ title, onClose, children }) => (
  <React.Fragment>
    <div className="tabs">
      <div className="tab active">{title}</div>
      <div className="icons">
        <div className="icon" title="Close" onClick={onClose}>✕</div>
      </div>
    </div>
    {children}
  </React.Fragment>
);
