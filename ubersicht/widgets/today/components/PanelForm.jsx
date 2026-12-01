import { captureFull } from "../actions.js";
import { today } from "../dates.js";

export const PanelForm = ({ state, dispatch }) => {
  const { form, busy } = state;
  const ready = form.title.trim() && !busy;
  const set = (key) => (e) => dispatch({ type: "FORM", key, value: e.target.value });
  const save = () => captureFull(state, dispatch);
  const onEnter = (e) => { if (e.key === "Enter") save(); };
  const onCmdEnter = (e) => { if (e.key === "Enter" && e.metaKey) save(); };

  return (
    <div className="panel-form">
      <div className="section">Title</div>
      <input className="field" type="text" placeholder="What's on your mind?" autoFocus value={form.title}
             onChange={set("title")} onKeyDown={onEnter} />
      <div className="section">Description</div>
      <textarea className="field" rows="8" placeholder="Details, links… (⌘↩ saves)" value={form.notes}
                onChange={set("notes")} onKeyDown={onCmdEnter} />
      <div className="section">Due date (optional)</div>
      <input className="field" type="date" min={today()} value={form.due}
             onChange={set("due")} onKeyDown={onEnter} />
      <div className="section">Tag (optional)</div>
      <input className="field" type="text" placeholder="school" value={form.tag}
             onChange={set("tag")} onKeyDown={onEnter} />
      <div className={"button save-item" + (ready ? "" : " off")} onClick={save}>
        {busy ? "Saving…" : "Save to Inbox"}
      </div>
    </div>
  );
};
