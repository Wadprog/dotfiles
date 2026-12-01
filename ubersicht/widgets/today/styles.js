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
`;
