import { SEARCH_PRS, SETTINGS } from "./config.js";

// Each search falls back to [] on failure; "err" says why ("rate", "other" or null).
export const command = `
R=$(${SEARCH_PRS} --review-requested=@me 2>/tmp/prw.err) || R='[]'
M=$(${SEARCH_PRS} --author=@me 2>>/tmp/prw.err) || M='[]'
[ -z "$R" ] && R='[]'
[ -z "$M" ] && M='[]'
if grep -qi 'rate limit' /tmp/prw.err; then E='"rate"'
elif [ -s /tmp/prw.err ]; then E='"other"'
else E=null; fi
printf '{"review":%s,"mine":%s,"err":%s,"settings":%s}' "$R" "$M" "$E" "$(cat ${SETTINGS} 2>/dev/null || echo '{}')"
`;
