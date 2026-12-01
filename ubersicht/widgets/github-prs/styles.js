import { baseStyles } from "../../styles/base.js";

export const className = baseStyles + `
  .icon.spin { animation: spin 1s linear infinite; opacity: 0.6; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .pr { display: block; padding: 6px 0; color: var(--text); text-decoration: none;
        border-top: 1px solid var(--surface0); }
  .pr:first-of-type { border-top: none; }
  .pr:hover .title { color: var(--accent); }
  .repo { font-size: 11px; color: var(--subtext); }
  .title { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .list { max-height: 160px; overflow-y: auto; }
  .check { display: flex; gap: 8px; padding: 4px 0; cursor: pointer; }
  .check input { accent-color: var(--accent); }
`;
