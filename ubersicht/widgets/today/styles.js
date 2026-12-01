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
`;
