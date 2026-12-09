import { Schema } from "effect";
import { describe, expect, it } from "vitest";

import { SportsSeed } from "../../schema/sports.js";
import type { SportsSeedEncoded } from "../../schema/sports.js";
import { events } from "./events.js";
import { nbaCollection } from "./index.js";
import { subjects } from "./subjects.js";

const regularSeasonGameCount = 1_230;
const cupChampionshipSourceId =
  "sports_game:espn:00000000-0000-4000-8000-000401909456";
const announcedGameCount = regularSeasonGameCount + 1;
const gamesPerTeam = 82;
const scheduleEvents: readonly SportsSeedEncoded["events"][number][] = events;
type ScheduleEvent = (typeof scheduleEvents)[number];

type TeamScheduleGame = {
  readonly event: ScheduleEvent;
  readonly opponent: string;
  readonly role: "home" | "away";
};

const scheduleKey = (startsAt: string, opponent: string) =>
  `${startsAt}|${opponent}`;

describe("2026-27 NBA schedule", () => {
  it("decodes as a sports seed with every announced game and team", () => {
    expect(() =>
      Schema.decodeUnknownSync(SportsSeed)(nbaCollection),
    ).not.toThrow();
    expect(subjects).toHaveLength(30);
    expect(scheduleEvents).toHaveLength(announcedGameCount);
  });

  it("has unique ESPN-backed event identities", () => {
    expect(new Set(scheduleEvents.map((event) => event.id)).size).toBe(
      announcedGameCount,
    );
    expect(new Set(scheduleEvents.map((event) => event.sourceId)).size).toBe(
      announcedGameCount,
    );
    expect(
      scheduleEvents.every((event) =>
        event.sourceId.startsWith("sports_game:espn:"),
      ),
    ).toBe(true);
  });

  it("links every game to both participating teams exactly once", () => {
    const subjectsByTitle = new Map<
      string,
      SportsSeedEncoded["subjects"][number]
    >(subjects.map((subject) => [subject.details.display, subject]));
    const feedCounts = new Map<string, number>();

    expect(subjectsByTitle.size).toBe(subjects.length);

    for (const subject of subjects) {
      const regularSeasonFeedIds = subject.feedIds.filter(
        (sourceId) => sourceId !== cupChampionshipSourceId,
      );
      expect(regularSeasonFeedIds).toHaveLength(gamesPerTeam);
      expect(new Set(subject.feedIds).size).toBe(subject.feedIds.length);

      for (const sourceId of subject.feedIds) {
        feedCounts.set(sourceId, (feedCounts.get(sourceId) ?? 0) + 1);
      }
    }

    expect(feedCounts.size).toBe(announcedGameCount);
    expect([...feedCounts.values()].every((count) => count === 2)).toBe(true);

    for (const event of scheduleEvents) {
      expect(event.participants).toHaveLength(2);
      expect(
        event.participants.map((participant) => participant.details.role),
      ).toEqual(["home", "away"]);

      for (const participant of event.participants) {
        const subject = subjectsByTitle.get(participant.details.title);
        expect(subject, participant.details.title).toBeDefined();
        expect(subject?.feedIds).toContain(event.sourceId);
      }
    }
  });

  it("matches every team game to the opponent's entry on the same date", () => {
    const eventsBySourceId = new Map(
      scheduleEvents.map((event) => [event.sourceId, event]),
    );
    const schedulesByTeam = new Map<string, Map<string, TeamScheduleGame>>();

    for (const subject of subjects) {
      const team = subject.details.display;
      const teamSchedule = new Map<string, TeamScheduleGame>();

      for (const sourceId of subject.feedIds) {
        const event = eventsBySourceId.get(sourceId);
        if (!event)
          throw new Error(`${team} references missing game ${sourceId}`);

        const teamParticipant = event.participants.find(
          (participant) => participant.details.title === team,
        );
        if (!teamParticipant) {
          throw new Error(`${team} is not a participant in ${sourceId}`);
        }

        const opponent = event.participants.find(
          (participant) => participant.details.title !== team,
        )?.details.title;
        if (!opponent)
          throw new Error(`${team} has no opponent in ${sourceId}`);

        const key = scheduleKey(event.startsAt, opponent);
        if (teamSchedule.has(key)) {
          throw new Error(`${team} has duplicate game ${key}`);
        }

        teamSchedule.set(key, {
          event,
          opponent,
          role: teamParticipant.details.role,
        });
      }

      expect(teamSchedule.size).toBe(subject.feedIds.length);
      schedulesByTeam.set(team, teamSchedule);
    }

    for (const [team, teamSchedule] of schedulesByTeam) {
      for (const game of teamSchedule.values()) {
        const reciprocal = schedulesByTeam
          .get(game.opponent)
          ?.get(scheduleKey(game.event.startsAt, team));
        if (!reciprocal) {
          throw new Error(
            `${game.opponent} is missing ${team} at ${game.event.startsAt}`,
          );
        }

        expect(reciprocal.opponent).toBe(team);
        expect(reciprocal.role).toBe(game.role === "home" ? "away" : "home");
        expect(reciprocal.event.sourceId).toBe(game.event.sourceId);
        expect(reciprocal.event.startsAt).toBe(game.event.startsAt);
        expect(reciprocal.event).toEqual(game.event);
      }
    }
  });

  it("includes the Cup championship as an extra game for both finalists", () => {
    const championship = scheduleEvents.find(
      (event) => event.sourceId === cupChampionshipSourceId,
    );
    expect(championship?.startsAt).toBe("2026-12-12T01:00:00Z");
    expect(championship?.participants.map(({ details }) => details)).toEqual([
      { _tag: "sports_game", role: "home", title: "Boston Celtics" },
      { _tag: "sports_game", role: "away", title: "San Antonio Spurs" },
    ]);
  });

  it("covers the announced season window", () => {
    const startsAt = scheduleEvents.map((event) => event.startsAt).sort();
    expect(startsAt[0]).toBe("2026-10-20T19:00:00Z");
    expect(startsAt.at(-1)).toBe("2027-04-12T00:30:00Z");
  });
});
