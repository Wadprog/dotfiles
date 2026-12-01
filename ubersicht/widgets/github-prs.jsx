import { run, React } from "uebersicht";

// ─── Config ────────────────────────────────────────────────────────────────
const SETTINGS = "$HOME/.config/pr-widget.json";
const fields = "number,title,repository,url";
const gh = "/opt/homebrew/bin/gh search prs --state=open --limit 50 --json " + fields;
const MAX_ITEMS = 3;

const FLAVORS = {
  latte:     { base: "#eff1f5", surface0: "#ccd0da", surface1: "#bcc0cc", text: "#4c4f69", subtext: "#6c6f85",
               accents: { mauve: "#8839ef", blue: "#1e66f5", lavender: "#7287fd", teal: "#179299", green: "#40a02b", yellow: "#df8e1d", peach: "#fe640b", red: "#d20f39", pink: "#ea76cb" } },
  frappe:    { base: "#303446", surface0: "#414559", surface1: "#51576d", text: "#c6d0f5", subtext: "#a5adce",
               accents: { mauve: "#ca9ee6", blue: "#8caaee", lavender: "#babbf1", teal: "#81c8be", green: "#a6d189", yellow: "#e5c890", peach: "#ef9f76", red: "#e78284", pink: "#f4b8e4" } },
  macchiato: { base: "#24273a", surface0: "#363a4f", surface1: "#494d64", text: "#cad3f5", subtext: "#a5adcb",
               accents: { mauve: "#c6a0f6", blue: "#8aadf4", lavender: "#b7bdf8", teal: "#8bd5ca", green: "#a6da95", yellow: "#eed49f", peach: "#f5a97f", red: "#ed8796", pink: "#f5bde6" } },
  mocha:     { base: "#1e1e2e", surface0: "#313244", surface1: "#45475a", text: "#cdd6f4", subtext: "#a6adc8",
               accents: { mauve: "#cba6f7", blue: "#89b4fa", lavender: "#b4befe", teal: "#94e2d5", green: "#a6e3a1", yellow: "#f9e2af", peach: "#fab387", red: "#f38ba8", pink: "#f5c2e7" } },
};
const FLAVOR_LABELS = { latte: "Latte", frappe: "Frappé", macchiato: "Macchiato", mocha: "Mocha" };

// ─── Command ───────────────────────────────────────────────────────────────
// Each search falls back to [] on failure; "err" says why ("rate", "other" or null).
export const command = `
R=$(${gh} --review-requested=@me 2>/tmp/prw.err) || R='[]'
M=$(${gh} --author=@me 2>>/tmp/prw.err) || M='[]'
[ -z "$R" ] && R='[]'
[ -z "$M" ] && M='[]'
if grep -qi 'rate limit' /tmp/prw.err; then E='"rate"'
elif [ -s /tmp/prw.err ]; then E='"other"'
else E=null; fi
printf '{"review":%s,"mine":%s,"err":%s,"settings":%s}' "$R" "$M" "$E" "$(cat ${SETTINGS} 2>/dev/null || echo '{}')"
`;

export const refreshFrequency = 300000; // every 5 minutes

// ─── State ─────────────────────────────────────────────────────────────────
export const initialState = {
  data: { review: [], mine: [] }, // last good GitHub results
  errKind: null,                  // null | "rate" | "other"
  refreshing: false,
  mode: "review", showSettings: false, settingsTab: "theme",
  loaded: false, selected: [], flavor: "mocha", accent: "mauve", x: 20, y: 220,
};

export const updateState = (event, prev) => {
  switch (event.type) {
    case "MODE": return { ...prev, mode: event.mode };
    case "TOGGLE_SETTINGS": return { ...prev, showSettings: !prev.showSettings };
    case "SETTINGS_TAB": return { ...prev, settingsTab: event.tab };
    case "TOGGLE_REPO": {
      const selected = prev.selected.includes(event.repo)
        ? prev.selected.filter((r) => r !== event.repo)
        : [...prev.selected, event.repo];
      return { ...prev, selected };
    }
    case "FLAVOR": return { ...prev, flavor: event.flavor };
    case "ACCENT": return { ...prev, accent: event.accent };
    case "POS": return { ...prev, [event.axis]: Math.max(0, event.value) };
    case "SAVED": return { ...prev, showSettings: false };
    case "REFRESHING": return { ...prev, refreshing: true };
    default: {
      // Regular refresh, or a manual one from the ↻ button.
      const next = { ...prev, refreshing: false };
      let parsed = null;
      try { parsed = JSON.parse(event.output); } catch (e) {}

      if (event.error || !parsed) {
        next.errKind = "other"; // keep the last good list on screen
        return next;
      }

      next.errKind = parsed.err || null;
      if (!parsed.err) {
        next.data = { review: parsed.review || [], mine: parsed.mine || [] };
      }

      if (!prev.loaded) {
        const s = parsed.settings || {};
        next.selected = s.repos || [];
        if (FLAVORS[s.flavor]) next.flavor = s.flavor;
        if (s.accent) next.accent = s.accent;
        if (typeof s.x === "number") next.x = s.x;
        if (typeof s.y === "number") next.y = s.y;
        next.loaded = true;
      }
      return next;
    }
  }
};

// ─── Styles ────────────────────────────────────────────────────────────────
export const className = `
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
  pointer-events: none;

  .card {
    position: absolute;
    pointer-events: auto;
    width: 340px;
    padding: 14px 16px;
    border-radius: 20px;
    background: var(--base-a);
    -webkit-backdrop-filter: blur(20px);
    backdrop-filter: blur(20px);
    border: 1px solid var(--surface1);
    color: var(--text);
    font-family: -apple-system, sans-serif;
    font-size: 13px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
    box-sizing: border-box;
  }
  .tabs { display: flex; gap: 6px; margin-bottom: 8px; align-items: center; }
  .tab { padding: 4px 10px; border-radius: 10px; cursor: pointer;
         background: var(--surface0); color: var(--subtext); font-weight: 600; }
  .tab.active { background: var(--accent); color: var(--base); }
  .icons { margin-left: auto; display: flex; gap: 10px; align-items: center; }
  .icon { cursor: pointer; font-size: 16px; color: var(--accent); user-select: none; }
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
  .list { max-height: 160px; overflow-y: auto; }
  .check { display: flex; gap: 8px; padding: 4px 0; cursor: pointer; }
  .check input { accent-color: var(--accent); }
  .pos-row { display: flex; align-items: center; gap: 8px; margin: 6px 0; }
  .pos-row .label { width: 14px; font-weight: 600; }
  .pos-row input[type=range] { flex: 1; accent-color: var(--accent); }
  .pos-row .val { width: 44px; text-align: right; font-variant-numeric: tabular-nums; }
  .nudge { width: 22px; height: 22px; border-radius: 6px; cursor: pointer; text-align: center;
           line-height: 22px; background: var(--surface0); color: var(--text); }
  .save { margin-top: 10px; padding: 5px 12px; border-radius: 10px; cursor: pointer;
          background: var(--accent); color: var(--base); display: inline-block; font-weight: 600; }
`;

// ─── Render ────────────────────────────────────────────────────────────────
export const render = (state, dispatch) => {
  const { data, errKind, refreshing, mode, showSettings, settingsTab,
          selected, flavor, accent, x, y } = state;

  const p = FLAVORS[flavor] || FLAVORS.mocha;
  const accentHex = p.accents[accent] || p.accents.mauve;
  const style = {
    left: x + "px", bottom: y + "px",
    "--base": p.base, "--base-a": p.base + "d9", "--surface0": p.surface0,
    "--surface1": p.surface1, "--text": p.text, "--subtext": p.subtext, "--accent": accentHex,
  };

  const notice =
    errKind === "rate"  ? "GitHub needs a short break. Retrying in a few minutes…" :
    errKind === "other" ? "Couldn't reach GitHub. Try ↻ in a bit." :
    null;

  const keep = (pr) => selected.length === 0 || selected.includes(pr.repository.nameWithOwner);
  const review = (data.review || []).filter(keep);
  const mine = (data.mine || []).filter(keep);
  const prs = (mode === "review" ? review : mine).slice(0, MAX_ITEMS);

  const allRepos = [...new Set([...(data.review || []), ...(data.mine || [])]
    .map((pr) => pr.repository.nameWithOwner).concat(selected))].sort();

  const refresh = () => {
    if (refreshing) return;
    dispatch({ type: "REFRESHING" });
    run(command)
      .then((out) => dispatch({ type: "DATA", output: out, error: null }))
      .catch((err) => dispatch({ type: "DATA", output: "", error: err }));
  };

  const save = () => {
    const json = JSON.stringify({ repos: selected, flavor, accent, x, y });
    run(`mkdir -p "$HOME/.config" && printf '%s' '${json}' > ${SETTINGS}`)
      .then(() => dispatch({ type: "SAVED" }));
  };

  const maxX = Math.max(0, window.innerWidth - 340);
  const maxY = Math.max(0, window.innerHeight - 100);

  const PosRow = ({ axis, value, max }) => (
    <div className="pos-row">
      <div className="label">{axis.toUpperCase()}</div>
      <div className="nudge" onClick={() => dispatch({ type: "POS", axis, value: value - 5 })}>−</div>
      <input type="range" min="0" max={max} value={value}
             onChange={(e) => dispatch({ type: "POS", axis, value: Number(e.target.value) })} />
      <div className="nudge" onClick={() => dispatch({ type: "POS", axis, value: value + 5 })}>+</div>
      <div className="val">{value}px</div>
    </div>
  );

  const Tab = ({ id, label, count }) => (
    <div className={"tab" + (mode === id ? " active" : "")}
         onClick={() => dispatch({ type: "MODE", mode: id })}>
      {label} ({count})
    </div>
  );

  const STab = ({ id, label }) => (
    <div className={"chip" + (settingsTab === id ? " active" : "")}
         onClick={() => dispatch({ type: "SETTINGS_TAB", tab: id })}>
      {label}
    </div>
  );

  return (
    <div className="card" style={style}>
      <div className="tabs">
        {showSettings ? (
          <div className="chips">
            <STab id="theme" label="Theme" />
            <STab id="repos" label="Repos" />
            <STab id="position" label="Position" />
          </div>
        ) : (
          <React.Fragment>
            <Tab id="review" label="To review" count={review.length} />
            <Tab id="mine" label="Mine" count={mine.length} />
          </React.Fragment>
        )}
        <div className="icons">
          {!showSettings && (
            <div className={"icon" + (refreshing ? " spin" : "")} title="Refresh" onClick={refresh}>↻</div>
          )}
          <div className="icon" title="Settings" onClick={() => dispatch({ type: "TOGGLE_SETTINGS" })}>
            {showSettings ? "✕" : "⚙︎"}
          </div>
        </div>
      </div>

      {showSettings ? (
        <div>
          {settingsTab === "theme" && (
            <div>
              <div className="section">Flavour</div>
              <div className="chips">
                {Object.keys(FLAVORS).map((f) => (
                  <div key={f} className={"chip" + (flavor === f ? " active" : "")}
                       onClick={() => dispatch({ type: "FLAVOR", flavor: f })}>
                    {FLAVOR_LABELS[f]}
                  </div>
                ))}
              </div>
              <div className="section">Accent</div>
              <div className="swatches">
                {Object.entries(p.accents).map(([name, hex]) => (
                  <div key={name} title={name}
                       className={"swatch" + (accent === name ? " active" : "")}
                       style={{ background: hex }}
                       onClick={() => dispatch({ type: "ACCENT", accent: name })} />
                ))}
              </div>
            </div>
          )}

          {settingsTab === "repos" && (
            <div>
              <div className="section">Repositories</div>
              <div className="list">
                {allRepos.length === 0 && <div className="empty">No repos found yet</div>}
                {allRepos.map((repo) => (
                  <label className="check" key={repo}>
                    <input type="checkbox" checked={selected.includes(repo)}
                           onChange={() => dispatch({ type: "TOGGLE_REPO", repo })} />
                    {repo}
                  </label>
                ))}
              </div>
            </div>
          )}

          {settingsTab === "position" && (
            <div>
              <div className="section">Position</div>
              <PosRow axis="x" value={x} max={maxX} />
              <PosRow axis="y" value={y} max={maxY} />
            </div>
          )}

          <div className="save" onClick={save}>Save</div>
        </div>
      ) : (
        <div>
          {notice && <div className="notice">{notice}</div>}
          {prs.length === 0 ? (
            !notice && <div className="empty">All clear 🎉</div>
          ) : (
            prs.map((pr) => (
              <a className="pr" href={pr.url} key={pr.url}>
                <div className="repo">{pr.repository.name} #{pr.number}</div>
                <div className="title">{pr.title}</div>
              </a>
            ))
          )}
        </div>
      )}
    </div>
  );
};
