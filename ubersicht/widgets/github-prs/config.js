import { GH, configPath } from "../../lib/settings.js";

export const SETTINGS = configPath("pr-widget.json");
export const MAX_ITEMS = 3;
export const REFRESH_MS = 5 * 60 * 1000;

const fields = "number,title,repository,url";
export const SEARCH_PRS = `${GH} search prs --state=open --limit 50 --json ${fields}`;
