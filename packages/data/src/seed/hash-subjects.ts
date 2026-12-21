import { hash } from "node:crypto";
import { Predicate } from "effect";

import type { SeedCollectionInput } from "../schema/catalog.js";

export const hashSubjects = (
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
