import { CARD_WIDTH, FONT_FAMILY, FONT_SIZE } from "../lib/settings.js";

// Full-screen click-through layer with a floating card; widgets append their own rules.
export const baseStyles = `
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
  pointer-events: none;

  /* Only carries the theme variables; takes no space of its own. */
  .themed { display: contents; }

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
  .tab { padding: 4px 10px; cursor: pointer; color: var(--subtext); font-weight: 600;
         border-bottom: 2px solid transparent; }
  .tab.active { color: var(--text); border-bottom-color: var(--accent); }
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
  .ctl .val { min-width: 44px; text-align: right; font-variant-numeric: tabular-nums; }
  .nudge { width: 22px; height: 22px; border-radius: 6px; cursor: pointer; text-align: center;
           line-height: 22px; background: var(--surface0); color: var(--text); }
  .grip { position: absolute; top: 2px; right: 6px; padding: 1px 4px; font-size: 12px; line-height: 1;
          color: var(--subtext); cursor: grab; user-select: none; -webkit-user-select: none;
          opacity: 0; transition: opacity 0.15s; }
  .card:hover .grip { opacity: 1; }
  /* Covers the screen during a drag so the cursor and mouse events don't depend on what is below. */
  .drag-layer { position: absolute; top: 0; left: 0; width: 100vw; height: 100vh; z-index: 20;
                pointer-events: auto; cursor: grabbing; }
  .ghost { position: absolute; box-sizing: border-box; border: 2px dashed var(--accent);
           border-radius: 20px; background: var(--surface0); opacity: 0.6; }
  .menu-layer { position: absolute; top: 0; left: 0; width: 100vw; height: 100vh; z-index: 20;
                pointer-events: auto; font-family: ${FONT_FAMILY}; font-size: ${FONT_SIZE}; }
  .menu { position: absolute; box-sizing: border-box; padding: 5px; border-radius: 10px;
          background: var(--base); border: 1px solid var(--surface1); color: var(--text);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35); }
  .menu-item { height: 32px; line-height: 32px; padding: 0 10px; border-radius: 6px; cursor: pointer; }
  .menu-item:hover { background: var(--accent); color: var(--base); }
  .color-row { display: flex; align-items: center; margin: 6px 0; }
  .color-label { width: 68px; flex: none; }
  .color-row .swatches { gap: 5px; flex-wrap: nowrap; }
  .notice { font-size: 12px; color: var(--text); background: var(--surface0);
            border-left: 3px solid var(--subtext); border-radius: 10px; padding: 6px 10px; margin-bottom: 8px; }
  .notice.danger { border-left-color: var(--danger); }
  .notice.warning { border-left-color: var(--warning); }
  /* Utilities, so they win over any widget rule. */
  .text-danger { color: var(--danger) !important; }
  .text-warning { color: var(--warning) !important; }
  .text-success { color: var(--success) !important; }
  .text-info { color: var(--info) !important; }
`;
