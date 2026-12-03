import { expect, it } from "vitest";

import { cdlCollection } from "./index.js";

it("seeds every confirmed opener and links each CDL franchise to its match", () => {
  const { subjects, events } = cdlCollection;
  expect(events).toHaveLength(8);
  expect(new Set(events.map((event) => event.sourceId)).size).toBe(8);
  expect(subjects).toHaveLength(12);
  expect(new Set(subjects.map((subject) => subject.id)).size).toBe(12);

  for (const subject of subjects) {
    const games = events.filter((event) =>
      event.participants.some(
        (participant) => participant.details.title === subject.details.display,
      ),
    );
    expect(games).toHaveLength(1);
    expect(subject.feedIds).toEqual(games.map((event) => event.sourceId));
  }
});
