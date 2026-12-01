#!/usr/bin/osascript -l JavaScript
// EventKit helper for the today widget. Arguments arrive through argv, never
// through an AppleScript string, so titles cannot inject code.
//
//   gtd.js setup                         create the Tasks calendar and Inbox list if missing
//   gtd.js tasks <from> <to>             JSON events in the Tasks calendar
//   gtd.js schedule <day> <title> [url] [due]  create an all-day event, print its JSON
//   gtd.js remove <id>                   delete an event from the Tasks calendar
ObjC.import("EventKit");

const TASKS = "Tasks";
const INBOX = "Inbox";
const EVENT = 0, REMINDER = 1;
const CALDAV = 2;
const UNDECIDED = 0, FULL_ACCESS = 3;

const store = $.EKEventStore.alloc.init;
const str = (s) => (s.isNil() ? "" : ObjC.unwrap(s));
const list = (arr) => (arr.isNil() ? [] : ObjC.unwrap(arr));
const fail = (message) => { throw new Error(message); };

// A Mac can have several sources called iCloud, so use the one that already
// holds calendars (or lists) of this kind.
const icloudSource = (kind) => {
  const owner = list(store.calendarsForEntityType(kind)).find((c) =>
    c.allowsContentModifications && Number(c.source.sourceType) === CALDAV && str(c.source.title) === "iCloud");
  return owner ? owner.source : fail("No iCloud account with " + (kind === EVENT ? "calendars" : "reminder lists"));
};

const find = (kind, title) => {
  const source = str(icloudSource(kind).sourceIdentifier);
  return list(store.calendarsForEntityType(kind))
    .find((c) => str(c.title) === title && str(c.source.sourceIdentifier) === source);
};

const ensure = (kind, title) => {
  if (find(kind, title)) return "exists";
  const cal = $.EKCalendar.calendarForEntityTypeEventStore(kind, store);
  cal.title = $(title);
  cal.source = icloudSource(kind);
  return store.saveCalendarCommitError(cal, true, null) ? "created" : fail("Could not create " + title);
};

const tasksCalendar = () => find(EVENT, TASKS) || fail("Tasks calendar is missing. Run ubersicht-setup.sh");

const formatter = () => {
  const f = $.NSDateFormatter.alloc.init;
  f.locale = $.NSLocale.localeWithLocaleIdentifier("en_US_POSIX");
  f.dateFormat = $("yyyy-MM-dd");
  return f;
};

const parseDay = (day) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day || "")) fail("Expected a date like 2026-01-31");
  const date = formatter().dateFromString($(day));
  return date.isNil() ? fail("Invalid date " + day) : date;
};

const toJson = (e) => ({
  id: str(e.calendarItemExternalIdentifier),
  title: str(e.title),
  date: str(formatter().stringFromDate(e.startDate)),
  url: (str(e.notes).match(/https?:\/\/\S+/) || [""])[0],
  due: (str(e.notes).match(/^Due: (\d{4}-\d{2}-\d{2})$/m) || ["", ""])[1],
});

const commands = {
  setup: () => ({ tasks: ensure(EVENT, TASKS), inbox: ensure(REMINDER, INBOX) }),

  tasks: (from, to) => {
    const end = parseDay(to).dateByAddingTimeInterval(86399);
    const predicate = store.predicateForEventsWithStartDateEndDateCalendars(parseDay(from), end, $([tasksCalendar()]));
    return list(store.eventsMatchingPredicate(predicate)).map(toJson);
  },

  schedule: (day, title, url, due) => {
    if (!title) fail("A title is required");
    const e = $.EKEvent.eventWithEventStore(store);
    e.calendar = tasksCalendar();
    e.title = $(title);
    e.allDay = true;
    e.startDate = parseDay(day);
    e.endDate = parseDay(day);
    const notes = [url, due && "Due: " + due].filter(Boolean).join("\n");
    if (notes) e.notes = $(notes);
    return store.saveEventSpanCommitError(e, 0, true, null) ? toJson(e) : fail("Could not save the event");
  },

  remove: (id) => {
    const calendar = str(tasksCalendar().calendarIdentifier);
    const event = list(store.calendarItemsWithExternalIdentifier($(id)))
      .find((i) => str(i.calendar.calendarIdentifier) === calendar);
    if (!event) fail("No such event in the Tasks calendar");
    return store.removeEventSpanCommitError(event, 0, true, null) ? { removed: id } : fail("Could not remove the event");
  },
};

// Shows the macOS permission prompt once, when the user has not decided yet.
const requestAccess = (kind) => {
  if (Number($.EKEventStore.authorizationStatusForEntityType(kind)) !== UNDECIDED) return;
  let answered = false;
  const done = () => { answered = true; };
  if (kind === EVENT) store.requestFullAccessToEventsWithCompletion(done);
  else store.requestFullAccessToRemindersWithCompletion(done);
  const deadline = Date.now() + 25000;
  while (!answered && Date.now() < deadline) {
    $.NSRunLoop.currentRunLoop.runUntilDate($.NSDate.dateWithTimeIntervalSinceNow(0.2));
  }
};

function run([name, ...args]) {
  if (!Object.keys(commands).includes(name)) fail("Usage: gtd.js setup | tasks | schedule | remove");
  for (const kind of [EVENT, REMINDER]) {
    requestAccess(kind);
    if (Number($.EKEventStore.authorizationStatusForEntityType(kind)) !== FULL_ACCESS) {
      fail("Allow full access to Calendars and Reminders in System Settings > Privacy & Security");
    }
  }
  return JSON.stringify(commands[name](...args));
}
