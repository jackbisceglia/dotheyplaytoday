import { hash } from "node:crypto";
import { Action, type Output } from "alchemy";
import { Effect, Predicate } from "effect";

import type { SeedCollectionInput } from "../schema/catalog.js";

export const deriveSubjectRevision = (
  collections: readonly Pick<SeedCollectionInput, "subjects">[],
) => {
  const subjects = collections
    .flatMap(({ subjects }) =>
      subjects.map(({ feedIds: _feedIds, ...subject }) => subject),
    )
    .sort((a, b) => a.id.localeCompare(b.id));

  const serialized = JSON.stringify(subjects, (_, value: unknown) =>
    Predicate.isObject(value)
      ? Object.fromEntries(
          Object.keys(value)
            .sort()
            .map((key) => [key, value[key]]),
        )
      : value,
  );
  return hash("sha256", serialized);
};

// Capture the seed for ordering only. Using it as an input would make the
// Worker binding unresolved during planning on every schedule update.
export const publishSubjectRevision = (
  seed: Output<void, never>,
  revision: string,
) =>
  Action(
    "SubjectRevision",
    Effect.gen(function* () {
      const seeded = yield* seed;
      return (input: { revision: string }) => Effect.as(seeded, input.revision);
    }),
  )({ revision });
