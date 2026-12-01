import { run } from "uebersicht";
import { CONFIG_DIR } from "./settings.js";

export const saveConfig = (path, data) => {
  const json = JSON.stringify(data).replace(/'/g, "'\\''");
  return run(`mkdir -p "${CONFIG_DIR}" && printf '%s' '${json}' > "${path}"`);
};
