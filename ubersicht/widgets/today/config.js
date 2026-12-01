import { ICAL_BUDDY, configPath } from "../../lib/settings.js";

export const CFG = configPath("today-widget.json");
export const ENV = configPath("today-widget.env"); // holds LINEAR_API_KEY
export const SCHOOL_CAL = "School";                  // name of the Moodle calendar subscription
export const ICAL = `${ICAL_BUDDY} -nc -nrd -b '' -iep title,datetime -ps '|~|' -df '%Y-%m-%d' -tf '%H:%M'`;
export const REFRESH_MS = 10 * 60 * 1000;
