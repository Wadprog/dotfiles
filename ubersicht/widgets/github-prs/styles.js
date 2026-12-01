import { baseStyles } from "../../styles/base.js";

export const className = baseStyles + `
  .icon.spin { animation: spin 1s linear infinite; opacity: 0.6; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .notice { font-size: 12px; color: var(--subtext); background: var(--surface0);
            border-radius: 10px; padding: 6px 10px; margin-bottom: 8px; }
  .pr { display: block; padding: 6px 0; color: var(--text); text-decoration: none;
        border-top: 1px solid var(--surface0); }
  .pr:first-of-type { border-top: none; }
  .pr:hover .title { color: var(--accent); }
  .repo { font-size: 11px; color: var(--subtext); }
  .title { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .list { max-height: 160px; overflow-y: auto; }
  .check { display: flex; gap: 8px; padding: 4px 0; cursor: pointer; }
  .check input { accent-color: var(--accent); }
  .ctl .val { width: 44px; }
  .save { margin-top: 10px; padding: 5px 12px; border-radius: 10px; cursor: pointer;
          background: var(--accent); color: var(--base); display: inline-block; font-weight: 600; }
`;
