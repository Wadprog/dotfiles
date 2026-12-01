import { saveConfig } from "../../lib/storage.js";
import { CFG } from "./config.js";

export const persist = (s) =>
  saveConfig(CFG, {
    day: s.day, picks: s.picks, done: s.done, doneTasks: s.doneTasks, leadDays: s.leadDays,
    x: s.x, y: s.y,
  });
