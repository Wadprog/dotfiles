import { FONT_FAMILY, FONT_SIZE } from "../../lib/settings.js";
import { baseStyles } from "../../styles/base.js";

export const className = baseStyles + `
  .section { margin: 10px 0 4px; }
  .row { display: flex; gap: 8px; align-items: flex-start; padding: 4px 0; cursor: pointer; }
  .row input { accent-color: var(--accent); margin-top: 2px; }
  .row .txt { flex: 1; min-width: 0; }
  .row .t { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .row .m { font-size: 11px; color: var(--subtext); }
  .row.done .t { text-decoration: line-through; opacity: 0.5; }
  .due { display: flex; justify-content: space-between; gap: 8px; padding: 3px 0; }
  .due .t { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .due .m { font-size: 11px; color: var(--subtext); white-space: nowrap; }
  .due.urgent .m { color: var(--accent); font-weight: 600; }
  .empty { padding: 4px 0; }
  .scroll { max-height: 280px; overflow-y: auto; }
  .tabs { gap: 4px; }
  .tab { padding: 4px 7px; font-size: 12px; white-space: nowrap; }
  .icons { gap: 6px; }
  .icon.spin { animation: spin 1s linear infinite; opacity: 0.6; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .notice { font-size: 12px; color: var(--subtext); background: var(--surface0);
            border-radius: 10px; padding: 6px 10px; margin-bottom: 8px; }
  .field { flex: 1; min-width: 0; width: 100%; box-sizing: border-box; padding: 6px 10px; border-radius: 10px;
           border: 1px solid var(--surface1); background: var(--surface0); color: var(--text);
           font: inherit; outline: none; }
  .field:focus { border-color: var(--accent); }
  .capture-row { display: flex; gap: 8px; margin-top: 6px; align-items: center; }
  .button { padding: 5px 12px; border-radius: 10px; cursor: pointer; display: inline-block;
            background: var(--accent); color: var(--base); font-weight: 600; }
  .off { opacity: 0.5; pointer-events: none; }
  .days { padding: 2px 0 6px; }
  .day { width: 44px; flex: none; }
  .due .txt { flex: 1; min-width: 0; }
  .struck { text-decoration: line-through; opacity: 0.5; }
  .note-line { padding: 3px 0; line-height: 1.4; }

  /* Keeps the panel above the other widgets. The layer itself is click-through. */
  z-index: 10;

  .inbox-head { display: flex; align-items: center; justify-content: space-between; margin-top: 8px; }
  .inbox-head .section { margin: 0; }
  .backdrop { position: absolute; top: 0; left: 0; width: 100vw; height: 100vh; pointer-events: auto;
              display: flex; align-items: center; justify-content: center; background: rgba(0, 0, 0, 0.55);
              color: var(--text); font-family: ${FONT_FAMILY}; font-size: ${FONT_SIZE}; }
  .panel { width: 70vw; height: 70vh; box-sizing: border-box; padding: 20px 24px; border-radius: 20px;
           display: flex; flex-direction: column; background: var(--base);
           border: 1px solid var(--surface1); box-shadow: 0 16px 48px rgba(0, 0, 0, 0.5); }
  .panel.saving .item-actions { opacity: 0.5; pointer-events: none; }
  .panel-title { font-size: 18px; font-weight: 600; }
  .panel-body { flex: 1; min-height: 0; display: flex; gap: 24px; }
  .panel-form { width: 36%; overflow-y: auto; }
  .panel-list { flex: 1; min-width: 0; overflow-y: auto; }
  .panel textarea.field { resize: none; line-height: 1.4; }
  .save-item { margin-top: 14px; }
  .item { padding: 10px 12px; margin-bottom: 8px; border-radius: 12px; background: var(--surface0); }
  .item-head { display: flex; gap: 10px; align-items: baseline; cursor: pointer; }
  .item-title { flex: 1; min-width: 0; font-weight: 600; overflow-wrap: anywhere; }
  .item-head .m { font-size: 11px; color: var(--accent); white-space: nowrap; }
  .item-notes { margin-top: 4px; color: var(--subtext); cursor: pointer; overflow-wrap: anywhere; }
  .item-notes.full { color: var(--text); white-space: pre-wrap; cursor: text; user-select: text; }
  .item-actions { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 8px; }
  .item-actions .chip { background: var(--surface1); color: var(--text); }
  .item-actions .chip.active { background: var(--accent); color: var(--base); }
`;
