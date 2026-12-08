import { Schema } from "effect";

import { SportEventSeed, SportSubjectSeed } from "./sports.js";
import { MmaEventSeed, MmaSubjectSeed } from "./mma.js";
import {
  hasUniqueCollectionIds,
  SeedCollectionId,
  SeedCollectionRevision,
} from "./seed.js";

const SeedCollectionFields = {
  id: SeedCollectionId,
  subjects: Schema.Array(Schema.Union([SportSubjectSeed, MmaSubjectSeed])),
  events: Schema.Array(Schema.Union([SportEventSeed, MmaEventSeed])),
};

const hasUniqueIds = Schema.makeFilter(function hasUniqueIds(collection: {
  readonly subjects: readonly { readonly id: string }[];
  readonly events: readonly { readonly id: string }[];
}) {
  if (
    new Set(collection.subjects.map((subject) => subject.id)).size !==
      collection.subjects.length ||
    new Set(collection.events.map((event) => event.id)).size !==
      collection.events.length
  ) {
    return "Seed subject and event IDs must be unique within a collection";
  }
  return undefined;
});

export type SeedCollection = typeof SeedCollection.Type;
export const SeedCollection = Schema.Struct({
  ...SeedCollectionFields,
  revision: Schema.optionalKey(SeedCollectionRevision),
}).check(hasUniqueIds);

export type SeedCollectionInput = Schema.Codec.Encoded<typeof SeedCollection>;

export type SeedCollectionList = typeof SeedCollectionList.Type;
export const SeedCollectionList = Schema.Array(SeedCollection).check(
  Schema.makeFilter(hasUniqueCollectionIds),
);

export type RegisteredSeedCollection = typeof RegisteredSeedCollection.Type;
export const RegisteredSeedCollection = Schema.Struct({
  ...SeedCollectionFields,
  revision: SeedCollectionRevision,
}).check(hasUniqueIds);

export type RegisteredSeedCollectionInput = Schema.Codec.Encoded<
  typeof RegisteredSeedCollection
>;
