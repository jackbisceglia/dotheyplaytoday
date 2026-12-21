import * as Alchemy from "alchemy";
import type { ResourceState } from "alchemy/State";
import { DateTime, Effect, Layer, Logger, Schema } from "effect";
import { describe, expect, it } from "@effect/vitest";

import { RegisteredSeedCollection } from "../schema/catalog.js";
import {
  SeedCollectionId,
  SeedCollectionRevision,
  SeedCollectionRevisionEntries,
} from "../schema/seed.js";
import {
  deriveSubjectRevision,
  publishSubjectRevision,
} from "./subject-revision.js";
import { buildDevSeed, devSeedWindow } from "./dev.js";
import {
  CatalogDeployRevision,
  deriveCatalogDeployRevision,
  SeedCollections,
} from "./index.js";

const productionById = new Map(
  SeedCollections.map((collection) => [collection.id, collection]),
);

const sourceIds = (collections: ReturnType<typeof buildDevSeed>) =>
  new Set(
    collections.flatMap((collection) =>
      collection.events.map((event) => event.sourceId),
    ),
  );

describe("development seed collections", () => {
  const now = new Date("2026-10-21T12:00:00Z");
  const window = devSeedWindow(now);
  const collections = buildDevSeed(now);

  it("keeps every production subject", () => {
    expect(collections).toHaveLength(SeedCollections.length);

    for (const collection of collections) {
      const production = productionById.get(collection.id);

      if (!production) {
        throw new Error(`Missing production collection ${collection.id}`);
      }

      expect(collection.subjects.map((subject) => subject.id)).toEqual(
        production.subjects.map((subject) => subject.id),
      );
    }
  });

  it("keeps only production events inside the window", () => {
    const productionSourceIds = sourceIds([...SeedCollections]);
    const eventCount = collections.reduce(
      (total, collection) => total + collection.events.length,
      0,
    );

    expect(eventCount).toBeGreaterThan(0);
    expect(eventCount).toBeLessThan(150);

    for (const collection of collections) {
      for (const event of collection.events) {
        expect(productionSourceIds.has(event.sourceId)).toBe(true);
        expect(
          DateTime.toEpochMillis(DateTime.makeUnsafe(event.startsAt)),
        ).toBeGreaterThanOrEqual(DateTime.toEpochMillis(window.from));
        expect(
          DateTime.toEpochMillis(DateTime.makeUnsafe(event.startsAt)),
        ).toBeLessThan(DateTime.toEpochMillis(window.to));
      }
    }
  });

  it("trims feed edges to retained events", () => {
    for (const collection of collections) {
      const retained = new Set(
        collection.events.map((event) => event.sourceId),
      );

      for (const subject of collection.subjects) {
        for (const sourceId of subject.feedIds) {
          expect(retained.has(sourceId)).toBe(true);
        }
      }
    }
  });

  it("includes UFC through the same development window and feed filtering", () => {
    const collections = buildDevSeed(new Date("2026-10-10T12:00:00Z"));
    const ufc = collections.find((collection) => collection.id === "mma.ufc");
    expect(ufc?.events).toHaveLength(1);
    expect(ufc?.subjects).toHaveLength(367);
    expect(ufc?.subjects.flatMap((subject) => subject.feedIds)).toHaveLength(
      25,
    );

    const later = buildDevSeed(new Date("2026-10-12T12:00:00Z"));
    const past = later.find((collection) => collection.id === "mma.ufc");
    expect(past?.events).toEqual([]);
    expect(past?.subjects).toHaveLength(367);
    expect(past?.subjects.flatMap((subject) => subject.feedIds)).toEqual([]);
  });

  it("derives the window from the provided instant", () => {
    const later = buildDevSeed(new Date("2026-10-28T12:00:00Z"));

    expect(sourceIds(collections)).not.toEqual(sourceIds(later));
  });
});

describe("production seed total uniqueness", () => {
  it("has globally unique subject and event identifiers across collections", () => {
    const subjectIds = SeedCollections.flatMap((collection) =>
      collection.subjects.map((subject) => subject.id),
    );
    const eventIds = SeedCollections.flatMap((collection) =>
      collection.events.map((event) => event.id),
    );
    const sourceIds = SeedCollections.flatMap((collection) =>
      collection.events.map((event) => event.sourceId),
    );

    expect(new Set(subjectIds).size).toBe(subjectIds.length);
    expect(new Set(eventIds).size).toBe(eventIds.length);
    expect(new Set(sourceIds).size).toBe(sourceIds.length);
  });
});

describe("catalog deploy revision", () => {
  it("hashes subject data independently of ordering and schedules", () => {
    const revision = deriveSubjectRevision(SeedCollections);
    const reordered = SeedCollections.map(({ subjects }) => ({
      subjects: subjects
        .map((subject) => ({
          ...subject,
          feedIds: [],
        }))
        .reverse(),
    })).reverse();
    expect(deriveSubjectRevision(reordered)).toBe(revision);

    const [nba] = SeedCollections;
    const team = nba.subjects[0];
    if (!team) throw new Error("Missing NBA team");
    const renamed = {
      ...team,
      details: { ...team.details, display: "New name" },
    };
    expect(deriveSubjectRevision([{ subjects: [renamed] }])).not.toBe(
      deriveSubjectRevision([{ subjects: [team] }]),
    );
    expect(deriveSubjectRevision(SeedCollections.slice(1))).not.toBe(revision);
  });

  it("preserves SeedCollections registry order and derives the sorted multiline deploy revision", () => {
    const expectedOrder = [
      "sports.nba",
      "sports.nfl",
      "sports.mlb",
      "sports.nhl",
      "mma.ufc",
      "sports.ncaam",
      "sports.ncaaf",
      "sports.cdl",
    ];
    expect(SeedCollections.map((collection) => collection.id)).toEqual(
      expectedOrder,
    );

    const expectedRevision = SeedCollections.map(
      ({ id, revision }) => `${id}::${revision}`,
    )
      .sort()
      .join("\n");
    expect(CatalogDeployRevision).toBe(expectedRevision);
    expect(CatalogDeployRevision.split("\n")).toHaveLength(
      SeedCollections.length,
    );
    expect(SeedCollections.map((collection) => collection.id)).toEqual(
      expectedOrder,
    );
  });

  it("is invariant to collection ordering and does not mutate input arrays", () => {
    const reversed = [...SeedCollections].reverse();
    const reversedIdsBefore = reversed.map((collection) => collection.id);

    expect(deriveCatalogDeployRevision(reversed)).toBe(CatalogDeployRevision);
    expect(reversed.map((collection) => collection.id)).toEqual(
      reversedIdsBefore,
    );

    const rotated = [
      ...SeedCollections.slice(3),
      ...SeedCollections.slice(0, 3),
    ];
    expect(deriveCatalogDeployRevision(rotated)).toBe(CatalogDeployRevision);
  });

  it("changes the derived deploy revision when any single collection revision bumps", () => {
    const base = [
      { id: "sports.nba", revision: "2026-12-06.1" },
      { id: "mma.ufc", revision: "2026-12-07.1" },
    ];
    const bumped = [
      { id: "sports.nba", revision: "2026-12-07.1" },
      { id: "mma.ufc", revision: "2026-12-07.1" },
    ];

    const initial = deriveCatalogDeployRevision(base);
    const next = deriveCatalogDeployRevision(bumped);
    expect(next).not.toBe(initial);
    expect(next).toBe("mma.ufc::2026-12-07.1\nsports.nba::2026-12-07.1");
  });

  it("validates strict whole revision strings and rejects invalid dates, suffixes, and newlines", () => {
    for (const valid of [
      "0099-12-31.1",
      "2026-12-07.1",
      "2026-12-07.10",
      "2024-02-29.2",
    ]) {
      expect(Schema.decodeSync(SeedCollectionRevision)(valid)).toBe(valid);
    }

    for (const invalid of [
      "",
      "2026-12-07",
      "2026-12-07.",
      "2026-12-07.0",
      "2026-12-07.01",
      "2026-12-07.-1",
      "2026-12-7.1",
      "2026-2-07.1",
      "2026-02-29.1",
      "2026-02-30.1",
      "2026-13-01.1",
      "2026-00-01.1",
      "2026-12-07.1\n",
      "2026-12-07.1\r\n",
      "\n2026-12-07.1",
      " 2026-12-07.1",
      "2026-12-07.1 ",
      "2026-12-07.1\nsports.nfl::2026-12-02.1",
    ]) {
      expect(
        () => Schema.decodeSync(SeedCollectionRevision)(invalid),
        JSON.stringify(invalid),
      ).toThrow();
      expect(
        () =>
          deriveCatalogDeployRevision([
            { id: "sports.nba", revision: invalid },
          ]),
        JSON.stringify(invalid),
      ).toThrow();
    }
  });

  it("validates allowed collection IDs, required revisions, non-empty lists, and rejects duplicates", () => {
    for (const invalidId of [
      "",
      "sports",
      "SPORTS.NBA",
      "sports.nba.extra",
      "sports.nba::2026-12-07.1",
      "sports.nba\n",
      "sports.nba\r\n",
      "\nsports.nba",
      "sports.nba ",
    ]) {
      expect(
        () => Schema.decodeSync(SeedCollectionId)(invalidId),
        JSON.stringify(invalidId),
      ).toThrow();
      expect(
        () =>
          deriveCatalogDeployRevision([
            { id: invalidId, revision: "2026-12-07.1" },
          ]),
        JSON.stringify(invalidId),
      ).toThrow();
    }

    expect(() => deriveCatalogDeployRevision([])).toThrow();

    expect(() =>
      deriveCatalogDeployRevision([
        { id: "sports.nba", revision: "2026-12-06.1" },
        { id: "sports.nba", revision: "2026-12-06.2" },
      ]),
    ).toThrow();

    expect(() =>
      Schema.decodeUnknownSync(SeedCollectionRevisionEntries)([
        { id: "sports.nba" },
      ]),
    ).toThrow();

    const { revision: _omitted, ...withoutRevision } = SeedCollections[0];
    expect(() =>
      Schema.decodeUnknownSync(RegisteredSeedCollection)(withoutRevision),
    ).toThrow();
  });

  it.live(
    "seeds on catalog changes and publishes changed subject revisions only after success",
    () =>
      Effect.gen(function* () {
        const store: Record<
          string,
          Record<string, Record<string, ResourceState>>
        > = {};
        const observedInputs: { target: string; version: string }[] = [];

        const TestSeedAction = Alchemy.Action(
          "SeedProduction",
          (input: {
            target: string;
            version: string;
            subjectRevision: string;
          }) =>
            Effect.sync(() => {
              observedInputs.push({
                target: input.target,
                version: input.version,
              });
              if (input.subjectRevision === "failed") {
                throw new Error("Seed failed");
              }
            }),
        );

        const revisions: string[] = [];
        const TestApi = Alchemy.Action(
          "TestApi",
          (input: { revision: string }) =>
            Effect.sync(() => {
              revisions.push(input.revision);
            }),
        );
        const deployWithVersion = (
          target: string,
          version: string,
          subjectRevision = "first",
        ) => {
          const stack: Alchemy.StackSpec = {
            name: "dotheyplaytoday",
            stage: "production",
            resources: {},
            actions: {},
            bindings: {},
            output: {},
          };
          const services = Layer.mergeAll(
            Alchemy.inMemoryState(store),
            Layer.succeed(Alchemy.Stage, "production"),
            Layer.succeed(Alchemy.Stack, stack),
            Layer.succeed(Alchemy.AlchemyContext, {
              dotAlchemy: ".alchemy",
              dev: false,
              adopt: false,
              updateStateStore: false,
            }),
            Logger.layer([]),
          );

          return Effect.gen(function* () {
            const seed = yield* TestSeedAction("SeedProduction", {
              target,
              version,
              subjectRevision,
            });
            const revision = yield* publishSubjectRevision(
              seed,
              subjectRevision,
            );
            yield* TestApi({ revision });
            const plan = yield* Alchemy.Plan.make(stack);
            if (revisions.at(-1) === subjectRevision) {
              expect(plan.actions.SubjectRevision?.action).toBe("noop");
              expect(plan.actions.TestApi?.action).toBe("noop");
            }
            const planned = plan.actions.SeedProduction?.action;
            yield* Alchemy.apply(plan);
            return planned;
          }).pipe(Effect.provide(services), Effect.scoped);
        };

        // Prior production state with legacy scalar CatalogSeedVersion.
        expect(yield* deployWithVersion("db/production", "2026-12-07.4")).toBe(
          "run",
        );

        // Rollout transition from scalar to multiline derived revision triggers one reimport.
        expect(
          yield* deployWithVersion("db/production", CatalogDeployRevision),
        ).toBe("run");

        // Subsequent deploys with identical multiline revision are no-ops.
        expect(
          yield* deployWithVersion("db/production", CatalogDeployRevision),
        ).toBe("noop");

        // Reordering the collection list produces the same revision and stays a no-op.
        const reorderedRevision = deriveCatalogDeployRevision(
          [...SeedCollections].reverse(),
        );
        expect(
          yield* deployWithVersion("db/production", reorderedRevision),
        ).toBe("noop");

        // Bumping one collection triggers a re-run with the updated multiline revision.
        const bumpRevision = (revision: string) => {
          const [date, suffix] = revision.split(".");
          if (!date || !suffix) {
            throw new Error(`Invalid revision: ${revision}`);
          }
          return `${date}.${String(Number(suffix) + 1)}`;
        };
        const bumpedRevision = deriveCatalogDeployRevision(
          SeedCollections.map((collection) =>
            collection.id === "sports.nba"
              ? { ...collection, revision: bumpRevision(collection.revision) }
              : collection,
          ),
        );
        expect(yield* deployWithVersion("db/production", bumpedRevision)).toBe(
          "run",
        );

        // Unchanged after the bump is a no-op again.
        expect(yield* deployWithVersion("db/production", bumpedRevision)).toBe(
          "noop",
        );

        // Changing DB target still triggers a run.
        expect(
          yield* deployWithVersion("db/production-next", bumpedRevision),
        ).toBe("run");

        expect(observedInputs).toEqual([
          { target: "db/production", version: "2026-12-07.4" },
          { target: "db/production", version: CatalogDeployRevision },
          { target: "db/production", version: bumpedRevision },
          { target: "db/production-next", version: bumpedRevision },
        ]);
        expect(revisions).toEqual(["first"]);
        const failed = yield* Effect.exit(
          deployWithVersion("db/production-next", bumpedRevision, "failed"),
        );
        expect(failed._tag).toBe("Failure");
        expect(revisions).toEqual(["first"]);
        expect(
          yield* deployWithVersion(
            "db/production-next",
            bumpedRevision,
            "second",
          ),
        ).toBe("run");
        expect(revisions).toEqual(["first", "second"]);
      }),
  );
});
