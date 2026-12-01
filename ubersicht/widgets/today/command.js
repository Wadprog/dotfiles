import { CFG, ENV, ICAL, SCHOOL_CAL } from "./config.js";

// Prints labelled sections; school deadlines are fetched 14 days ahead and
// filtered by the lead-days setting in the widget.
export const command = `
[ -f "${ENV}" ] && . "${ENV}"
echo "##CAL"; ${ICAL} -ec "${SCHOOL_CAL}" eventsToday 2>/dev/null
echo "##SCHOOL"; ${ICAL} -ic "${SCHOOL_CAL}" eventsToday+14 2>/dev/null
echo "##LINEAR"
if [ -n "$LINEAR_API_KEY" ]; then
  /usr/bin/curl -s --max-time 10 https://api.linear.app/graphql \
    -H "Authorization: $LINEAR_API_KEY" -H "Content-Type: application/json" \
    -d '{"query":"{ viewer { assignedIssues(first: 25, filter: { completedAt: { null: true }, canceledAt: { null: true } }) { nodes { identifier title url } } } }"}'
fi
echo; echo "##CFG"; cat "${CFG}" 2>/dev/null
`;
