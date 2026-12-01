import { CFG, GTD_DATA, REVIEW, REVIEW_STATUS } from "./config.js";

// Prints labelled sections, see scripts/gtd-data.sh.
export const command = `
${GTD_DATA} 2>/dev/null
echo "##STATUS"
if [ -n "$(find "${REVIEW_STATUS}" -mmin +10 2>/dev/null)" ] && grep -q '^running' "${REVIEW_STATUS}"; then
  echo "error: The last review was interrupted. Try Regenerate."
else
  cat "${REVIEW_STATUS}" 2>/dev/null
fi
echo; echo "##REVIEW"; cat "${REVIEW}" 2>/dev/null
echo; echo "##CFG"; cat "${CFG}" 2>/dev/null
echo; echo "##END"
`;
