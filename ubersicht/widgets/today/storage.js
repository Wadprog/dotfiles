import { saveConfig } from "../../lib/storage.js";
import { CFG } from "./config.js";

export const persist = (s) =>
  saveConfig(CFG, {
    day: s.day, picks: s.picks, done: s.done, doneTasks: s.doneTasks, leadDays: s.leadDays,
    flavor: s.flavor, accent: s.accent, x: s.x, y: s.y,
  });
