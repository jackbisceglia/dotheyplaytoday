import { expect, it } from "vitest";

import { cdlCollection } from "./index.js";

it("links each franchise to its confirmed CDL matches", () => {
  const { subjects, events } = cdlCollection;
  expect(events).toHaveLength(138);
  expect(new Set(events.map((event) => event.sourceId)).size).toBe(138);
  expect(subjects).toHaveLength(12);
  expect(new Set(subjects.map((subject) => subject.id)).size).toBe(12);

  const kickoffGames = events.filter(
    (event) => event.details.event === "CDL Kickoff Minor",
  );
  expect(kickoffGames).toHaveLength(24);

  for (const subject of subjects) {
    const games = events.filter((event) =>
      event.participants.some(
        (participant) => participant.details.title === subject.details.display,
      ),
    );
    expect(
      kickoffGames.filter(
        (event) =>
          games.includes(event) && event.startsAt < "2026-12-06T00:00:00Z",
      ),
    ).toHaveLength(2);
    expect(subject.feedIds).toEqual(games.map((event) => event.sourceId));
  }
});
