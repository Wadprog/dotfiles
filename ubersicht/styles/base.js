import { CARD_WIDTH, FONT_FAMILY, FONT_SIZE } from "../lib/settings.js";

// Full-screen click-through layer with a floating card; widgets append their own rules.
export const baseStyles = `
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
  pointer-events: none;

  .card {
    position: absolute;
    pointer-events: auto;
    width: ${CARD_WIDTH}px;
    padding: 14px 16px;
    border-radius: 20px;
    background: var(--base-a);
    -webkit-backdrop-filter: blur(20px);
    backdrop-filter: blur(20px);
    border: 1px solid var(--surface1);
    color: var(--text);
    font-family: ${FONT_FAMILY};
    font-size: ${FONT_SIZE};
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
    box-sizing: border-box;
  }
  .tabs { display: flex; gap: 6px; margin-bottom: 8px; align-items: center; }
  .tab { padding: 4px 10px; border-radius: 10px; cursor: pointer;
         background: var(--surface0); color: var(--subtext); font-weight: 600; }
  .tab.active { background: var(--accent); color: var(--base); }
  .icons { margin-left: auto; display: flex; gap: 10px; align-items: center; }
  .icon { cursor: pointer; font-size: 16px; color: var(--accent); user-select: none; }
  .empty { color: var(--subtext); }
  .section { font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em;
             color: var(--subtext); margin: 10px 0 6px; }
  .chips { display: flex; gap: 6px; flex-wrap: wrap; }
  .chip { padding: 3px 9px; border-radius: 10px; cursor: pointer;
          background: var(--surface0); color: var(--subtext); }
  .chip.active { background: var(--accent); color: var(--base); font-weight: 600; }
  .swatches { display: flex; gap: 8px; flex-wrap: wrap; }
  .swatch { width: 20px; height: 20px; border-radius: 50%; cursor: pointer;
            border: 2px solid transparent; }
  .swatch.active { border-color: var(--text); }
  .ctl { display: flex; align-items: center; gap: 8px; margin: 6px 0; }
  .ctl .label { width: 14px; font-weight: 600; }
  .ctl input[type=range] { flex: 1; accent-color: var(--accent); }
  .ctl .val { min-width: 44px; text-align: right; font-variant-numeric: tabular-nums; }
  .nudge { width: 22px; height: 22px; border-radius: 6px; cursor: pointer; text-align: center;
           line-height: 22px; background: var(--surface0); color: var(--text); }
`;
