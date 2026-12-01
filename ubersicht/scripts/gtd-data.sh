#!/bin/bash
# Prints every GTD data source as a labelled section. Used by the today widget
# and by weekly-review.sh. A failing source prints "error: ..." in its section.

SCHOOL_CAL="UItesa courses." # Moodle calendar subscription
ENV_FILE="$HOME/.config/today-widget.env" # holds LINEAR_API_KEY

# Resolve the ~/.local/bin symlink to find the other scripts
SCRIPT_DIR="$(cd "$(dirname "$(readlink "$0" || echo "$0")")" && pwd)"
export PATH="/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin"
export LANG=en_US.UTF-8

# A pending macOS permission prompt would otherwise block forever
limit() {
    perl -e 'alarm shift; exec @ARGV' 30 "$@" 2>&1 || echo "error: ${1##*/} failed"
}

linear_issues() {
    [ -f "$ENV_FILE" ] && . "$ENV_FILE"
    if [ -z "$LINEAR_API_KEY" ]; then
        echo "nokey"
        return
    fi
    # The header goes through stdin so the key never shows up in ps
    printf 'header = "Authorization: %s"\n' "$LINEAR_API_KEY" |
        curl -sS --max-time 10 -K - https://api.linear.app/graphql \
            -H "Content-Type: application/json" \
            -d '{"query":"{ viewer { assignedIssues(first: 50, filter: { completedAt: { null: true }, canceledAt: { null: true } }) { nodes { identifier title url dueDate } } } }"}' 2>&1 ||
        echo "error: Linear request failed"
}

echo "##SCHOOL"
limit icalBuddy -nc -nrd -b '' -iep title,datetime -ps '|~|' -df '%Y-%m-%d' -tf '%H:%M' -ic "$SCHOOL_CAL" eventsToday+14
echo "##TASKS"
limit osascript -l JavaScript "$SCRIPT_DIR/gtd.js" tasks "$(date -v-30d +%F)" "$(date -v+14d +%F)"
echo "##REMINDERS"
# Notes can hold private text, so they are only included for Inbox items, which
# the widget shows. weekly-review.sh never passes them on.
reminders="$(limit reminders show-all --format json)"
printf '%s' "$reminders" | jq -c 'map({externalId, list, title, dueDate} + if .list == "Inbox" then {notes} else {} end)' 2>/dev/null || echo "error: $reminders"
echo; echo "##LINEAR"
linear_issues
echo
