import { expect, it } from "vitest";

import { cdlCollection } from "./index.js";

it("links each franchise to its confirmed CDL matches", () => {
  const { subjects, events } = cdlCollection;
  expect(events).toHaveLength(130);
  expect(new Set(events.map((event) => event.sourceId)).size).toBe(130);
  expect(subjects).toHaveLength(12);
  expect(new Set(subjects.map((subject) => subject.id)).size).toBe(12);

  for (const subject of subjects) {
    const games = events.filter((event) =>
      event.participants.some(
        (participant) => participant.details.title === subject.details.display,
      ),
    );
    expect(
      games.filter((event) => event.details.event === "CDL Kickoff Minor"),
    ).toHaveLength(2);
    expect(subject.feedIds).toEqual(games.map((event) => event.sourceId));
  }
});
