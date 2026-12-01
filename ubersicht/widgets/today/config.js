import { configPath } from "../../lib/settings.js";

export const CFG = configPath("today-widget.json");
export const REVIEW = configPath("today-widget-review.md");
export const REVIEW_STATUS = configPath("today-widget-review.status");

// Linked by scripts/ubersicht-setup.sh
const BIN = "$HOME/.local/bin";
export const GTD = `"${BIN}/ubersicht-gtd"`;
export const GTD_DATA = `"${BIN}/ubersicht-gtd-data"`;

export const REMINDERS = "/opt/homebrew/bin/reminders";
export const INBOX_LIST = "Inbox";
export const REVIEW_AGENT = "com.dotfiles.weekly-review";

export const REFRESH_MS = 10 * 60 * 1000;
