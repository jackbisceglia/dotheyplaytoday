import { describe, expect, it } from "@effect/vitest";
import { Effect, Layer, Schema } from "effect";
import { vi } from "vitest";

import { Database } from "../../../lib/database/service.js";
import { EventId } from "../../events/schema.js";
import { Subject, SubjectId } from "../schema.js";
import { Subjects, SubjectsLayer } from "../service.js";

const makeTeam = (index: number) => {
  const suffix = String(index).padStart(12, "0");
  return Schema.decodeUnknownSync(Subject)({
    id: `00000000-0000-4000-8000-${suffix}`,
    _tag: "sports_team",
    details: {
      _tag: "sports_team",
      league: { id: "nba", conferenceId: "east" },
      display: `Team ${String(index)}`,
      name: `Team ${String(index)}`,
      location: "City",
      abbreviation: "NBA",
    },
  });
};

describe("batched subject writes", () => {
  it.effect(
    "chunks upsertMany, addEventsToFeeds, and removeEventsFromFeeds at 500 rows",
    () =>
      Effect.gen(function* () {
        const upsertChunks: number[] = [];
        const feedChunks: number[] = [];
        const deleteChunks: number[] = [];

        const insert = vi.fn(() => ({
          values: (rows: readonly unknown[]) => ({
            onConflictDoUpdate: () => {
              upsertChunks.push(rows.length);
              return {
                returning: () => Effect.succeed(rows),
              };
            },
            onConflictDoNothing: () => {
              feedChunks.push(rows.length);
              return Effect.void;
            },
          }),
        }));
        const del = vi.fn(() => ({
          where: () => {
            deleteChunks.push(1);
            return Effect.void;
          },
        }));

        const layer = SubjectsLayer.pipe(
          Layer.provide(
            // lint(anti-slop/require-safety-comment-for-type-assertion): This test only invokes insert and delete on Database; other Drizzle methods are never accessed.
            // oxlint-disable-next-line anti-slop/no-chained-type-assertions -- This fixture intentionally omits unused Drizzle methods.
            Layer.succeed(Database, {
              insert,
              delete: del,
            } as unknown as Database),
          ),
        );

        const subjects = yield* Subjects.pipe(Effect.provide(layer));

        expect(yield* subjects.upsertMany([])).toEqual([]);
        yield* subjects.addEventsToFeeds([]);
        yield* subjects.removeEventsFromFeeds([], ["mma_fighter"]);
        yield* subjects.removeEventsFromFeeds(
          [EventId.make("00000000-0000-4000-8000-000000000001")],
          [],
        );
        expect(insert).not.toHaveBeenCalled();
        expect(del).not.toHaveBeenCalled();

        const teamBatch = Array.from({ length: 501 }, (_, index) =>
          makeTeam(index + 1),
        );
        const upserted = yield* subjects.upsertMany(teamBatch);
        expect(upserted).toHaveLength(501);
        expect(upsertChunks).toEqual([500, 1]);

        const subjectId = SubjectId.make(
          "00000000-0000-4000-8000-000000000001",
        );
        const edges = Array.from({ length: 502 }, (_, index) => ({
          subjectId,
          eventId: EventId.make(
            `00000000-0000-4000-8000-${String(index + 1).padStart(12, "0")}`,
          ),
        }));
        yield* subjects.addEventsToFeeds(edges);
        expect(feedChunks).toEqual([500, 2]);

        yield* subjects.removeEventsFromFeeds(
          edges.map((edge) => edge.eventId),
          ["mma_fighter", "mma_tracking"],
        );
        expect(deleteChunks).toHaveLength(2);
      }),
  );
});
