import { describe, expect, it } from "vitest";
import { DateTime, Predicate, Schema } from "effect";
import { Subject } from "@dtpt/core/modules/subjects/schema";
import { EventWithParticipants } from "@dtpt/core/modules/events/joined";
import { SubscriptionWithSubject } from "@dtpt/core/modules/subscriptions/schema";

import {
  cdlRematch,
  collegeFootball,
  empire,
  makeGame,
} from "@dtpt/core/modules/weekly-digest/__tests__/fixtures";

import { scheduleRows, scheduleWeeks } from "../schedule.js";

const team = (id: string, display: string, name: string) =>
  Schema.decodeUnknownSync(Subject)({
    id,
    _tag: "sports_team",
    details: {
      _tag: "sports_team",
      league: { id: "nba", conferenceId: "east" },
      display,
      name,
      location: name,
      abbreviation: "BOS",
    },
  });
const celtics = team(
  "00000000-0000-4000-8000-000000000001",
  "Boston Celtics",
  "Celtics",
);
const knicks = team(
  "00000000-0000-4000-8000-000000000002",
  "New York Knicks",
  "Knicks",
);
const game = (id: string, startsAt: string) =>
  Schema.decodeUnknownSync(EventWithParticipants)({
    id,
    startsAt,
    _tag: "sports_game",
    availability: "active",
    sourceId: `sports_game:manual:${id}`,
    details: { _tag: "sports_game", leagueId: "nba" },
    participants: [celtics, knicks].map((subject, index) => ({
      id: subject.id,
      eventId: id,
      _tag: "sports_game",
      details: {
        _tag: "sports_game",
        role: index === 0 ? "home" : "away",
        title: subject.details.display,
      },
    })),
  });
const timezone = DateTime.zoneMakeNamedUnsafe("America/New_York");
const now = DateTime.makeUnsafe("2026-03-08T12:00:00Z");
const todayGame = game(
  "00000000-0000-4000-8000-000000000010",
  "2026-03-09T00:30:00.000Z",
);
const tomorrowGame = game(
  "00000000-0000-4000-8000-000000000020",
  "2026-03-09T17:00:00.000Z",
);
const subscription = (
  subject: Subject,
  events: readonly EventWithParticipants[],
) => ({
  ...Schema.decodeUnknownSync(SubscriptionWithSubject)({
    id: subject.id,
    userId: "00000000-0000-4000-8000-000000000003",
    subjectId: subject.id,
    subject,
    schedule: { _tag: "fixed_local_time", sendAtSecondsLocal: 32400 },
    lastSentAt: null,
  }),
  events,
});
// Each team's batch is deliberately out of order; rendering sorts across both.
const schedule = [
  subscription(celtics, [tomorrowGame, todayGame]),
  subscription(knicks, [tomorrowGame, todayGame]),
];
const rows = (
  value: typeof schedule,
  catalog: readonly Subject[] = [celtics, knicks],
) =>
  scheduleRows(value, timezone, catalog, now).filter((row) =>
    Predicate.isTagged(row, "sports_game"),
  );

describe("dashboard schedule", () => {
  it("deduplicates shared CDL matches by event ID and keeps same-day rematches", () => {
    const miami = {
      ...knicks,
      details: {
        ...empire.details,
        display: "Miami Heretics",
        name: "Heretics",
      },
    };
    const result = scheduleRows(
      [
        subscription(empire, cdlRematch),
        subscription(miami, [...cdlRematch].reverse()),
      ],
      timezone,
      [empire, miami],
      DateTime.makeUnsafe("2026-12-04T12:00:00Z"),
    );
    expect(result).toHaveLength(2);
    expect(result[0]).toMatchObject({
      matchup: "vs",
      time: "2:00 PM",
      label: "CDL Kickoff Minor",
    });
    expect(result[1]).toMatchObject({ matchup: "vs", time: "7:30 PM" });
  });

  it("uses the sports schedule path and local date for college football", () => {
    const event = makeGame(
      collegeFootball,
      "Test Opponent",
      "2026-11-15T00:30:00Z",
      750,
      false,
    );
    const result = scheduleRows(
      [subscription(collegeFootball, [event])],
      timezone,
      [collegeFootball],
      DateTime.makeUnsafe("2026-11-14T12:00:00Z"),
    );
    expect(result).toHaveLength(1);
    expect(result[0]).toMatchObject({
      _tag: "sports_game",
      title: "Football",
      opponent: "Test Opponent",
      matchup: "@",
      day: { date: "2026-11-14", name: "Today" },
      time: "7:30 PM",
      subjects: [collegeFootball],
    });
  });

  it("sorts subscription batches by start and uses the user's calendar and local time", () => {
    const result = rows(schedule);
    expect(
      result.map((row) => [
        row.day.name,
        row.day.label,
        row.time,
        `${row.matchup} ${row.opponent}`,
      ]),
    ).toEqual([
      ["Today", "Mar 8", "8:30 PM", "vs Knicks"],
      ["Tomorrow", "Mar 9", "1:00 PM", "vs Knicks"],
    ]);
  });

  it("names days by local calendar date across daylight saving changes", () => {
    const days = (at: string, starts: readonly string[]) =>
      scheduleRows(
        [
          subscription(
            celtics,
            starts.map((startsAt, index) =>
              game(
                `00000000-0000-4000-8000-${index.toString().padStart(12, "0")}`,
                startsAt,
              ),
            ),
          ),
        ],
        timezone,
        [celtics, knicks],
        DateTime.makeUnsafe(at),
      ).map(({ day }) => [day.date, day.name, day.label]);

    // Spring forward: March 8 is 23 hours long.
    expect(
      days("2026-03-08T12:00:00Z", [
        "2026-03-09T03:59:00Z",
        "2026-03-09T04:30:00Z",
        "2026-03-10T03:59:00Z",
        "2026-03-10T04:00:00Z",
      ]),
    ).toEqual([
      ["2026-03-08", "Today", "Mar 8"],
      ["2026-03-09", "Tomorrow", "Mar 9"],
      ["2026-03-09", "Tomorrow", "Mar 9"],
      ["2026-03-10", "Tuesday", "Mar 10"],
    ]);
    // Fall back: November 1 is 25 hours long, and late evening is still today.
    expect(
      days("2026-11-01T03:30:00Z", [
        "2026-11-01T03:45:00Z",
        "2026-11-02T04:30:00Z",
        "2026-11-02T05:00:00Z",
        "2026-11-09T05:00:00Z",
      ]),
    ).toEqual([
      ["2026-10-31", "Today", "Oct 31"],
      ["2026-11-01", "Tomorrow", "Nov 1"],
      ["2026-11-02", "Monday", "Nov 2"],
      ["2026-11-09", "Monday", "Nov 9"],
    ]);
  });

  it("matches participants and catalog names despite case and surrounding whitespace", () => {
    const formatted = schedule.map((pick) => ({
      ...pick,
      events: pick.events.map((event) => ({
        ...event,
        participants: event.participants.map((participant) => ({
          ...participant,
          details: {
            ...participant.details,
            title: `  ${participant.details.title.toUpperCase()}  `,
          },
        })),
      })),
    }));
    expect(rows(formatted)[0]?.opponentTeam).toEqual(knicks);
    expect(
      rows(formatted).map((row) => [
        row.title,
        `${row.matchup} ${row.opponent}`,
      ]),
    ).toEqual([
      ["Celtics", "vs Knicks"],
      ["Celtics", "vs Knicks"],
    ]);
  });

  it("preserves both participants in away-at-home order when the subscribed display is unrecognized", () => {
    const renamed = {
      ...celtics,
      details: { ...celtics.details, display: "An unrecognized display name" },
    };
    const schedule = [subscription(renamed, [todayGame])];
    expect(rows(schedule)).toMatchObject([
      {
        subjects: [renamed],
        title: "Knicks",
        matchup: "@",
        opponent: "Celtics",
      },
    ]);
    expect(rows(schedule, [])).toMatchObject([
      {
        title: "New York Knicks",
        matchup: "@",
        opponent: "Boston Celtics",
      },
    ]);
  });

  it("deduplicates matching participant sets at the same start, even with different IDs and ordering", () => {
    const duplicate = {
      ...todayGame,
      id: tomorrowGame.id,
      participants: [...todayGame.participants]
        .reverse()
        .map((participant) => ({
          ...participant,
          details: {
            ...participant.details,
            title: `  ${participant.details.title.toUpperCase()}  `,
          },
        })),
    };
    expect(
      rows([
        subscription(celtics, [todayGame]),
        subscription(knicks, [duplicate]),
      ]),
    ).toHaveLength(1);
    expect(
      rows([subscription(celtics, [todayGame, tomorrowGame])]),
    ).toHaveLength(2);
    expect(rows([subscription(knicks, [todayGame])])).toMatchObject([
      { subjects: [knicks], matchup: "@", opponent: "Celtics" },
    ]);
  });

  it("retains both subscribed teams on a single matchup, in either subscription order", () => {
    expect(rows(schedule)).toMatchObject([
      { subjects: [celtics, knicks], opponentTeam: knicks },
      { subjects: [celtics, knicks], opponentTeam: knicks },
    ]);
    expect(rows([...schedule].reverse())).toMatchObject([
      { subjects: [knicks, celtics], opponentTeam: celtics },
      { subjects: [knicks, celtics], opponentTeam: celtics },
    ]);
    expect(rows([subscription(celtics, [todayGame])])).toMatchObject([
      { subjects: [celtics], opponentTeam: undefined },
    ]);
  });

  it("keeps doubleheaders separate", () => {
    const schedule = [
      subscription(celtics, [
        todayGame,
        game(
          "00000000-0000-4000-8000-000000000030",
          "2026-03-09T02:30:00.000Z",
        ),
      ]),
    ];
    expect(rows(schedule)).toHaveLength(2);
  });

  it("supports empty and one-game states and retains unknown opponent names", () => {
    expect(rows([])).toEqual([]);
    expect(rows([subscription(celtics, [])])).toEqual([]);
    expect(rows([subscription(celtics, [todayGame])], [])).toMatchObject([
      { matchup: "vs", opponent: "New York Knicks", day: { name: "Today" } },
    ]);
  });
});

describe("dashboard schedule weeks", () => {
  it("pages Monday-to-Sunday local weeks from today's through the window's last day", () => {
    // Thursday Dec 17 in New York, though already Friday in UTC.
    const weeks = scheduleWeeks(
      timezone,
      DateTime.makeUnsafe("2026-12-18T03:00:00Z"),
    );
    expect(weeks).toEqual([
      {
        start: "2026-12-14",
        end: "2026-12-20",
        name: "This week",
        range: "Dec 14 – 20",
      },
      {
        start: "2026-12-21",
        end: "2026-12-27",
        name: "Next week",
        range: "Dec 21 – 27",
      },
      {
        start: "2026-12-28",
        end: "2027-01-03",
        name: "Dec 28 – Jan 3",
        range: "Dec 28 – Jan 3",
      },
    ]);
  });

  it("stops at next week when the window starts on a Monday", () => {
    const weeks = scheduleWeeks(
      timezone,
      DateTime.makeUnsafe("2026-03-09T12:00:00Z"),
    );
    expect(weeks.map((week) => week.range)).toEqual([
      "Mar 9 – 15",
      "Mar 16 – 22",
    ]);
  });
});
