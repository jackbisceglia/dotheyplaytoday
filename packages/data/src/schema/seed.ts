import { Schema } from "effect";

const SeedCollectionIdPattern = /^[a-z][a-z0-9_-]*\.[a-z][a-z0-9_-]*$/;
const SeedCollectionRevisionPattern = /^(\d{4})-(\d{2})-(\d{2})\.([1-9]\d*)$/;

const hasNoLineBreak = (value: string) =>
  !value.includes("\n") && !value.includes("\r");

const isValidCalendarDate = (year: number, month: number, day: number) => {
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
};

export type SeedCollectionId = typeof SeedCollectionId.Type;
export const SeedCollectionId = Schema.String.check(
  Schema.isPattern(SeedCollectionIdPattern, {
    identifier: "SeedCollectionId",
    description: "a seed collection id formatted as <family>.<collection>",
  }),
  Schema.makeFilter(function hasNoCollectionIdLineBreak(value) {
    if (!hasNoLineBreak(value)) {
      return "Seed collection IDs must not contain line breaks";
    }
    return undefined;
  }),
).pipe(Schema.brand("SeedCollectionId"));

export type SeedCollectionRevision = typeof SeedCollectionRevision.Type;
export const SeedCollectionRevision = Schema.String.check(
  Schema.isPattern(/^\d{4}-\d{2}-\d{2}\.[1-9]\d*$/, {
    identifier: "SeedCollectionRevision",
    description:
      "a manual catalog revision formatted as YYYY-MM-DD.N with a positive suffix",
  }),
  Schema.makeFilter(function isValidSeedCollectionRevision(value) {
    if (!hasNoLineBreak(value)) {
      return "Catalog revisions must not contain line breaks";
    }
    const match = SeedCollectionRevisionPattern.exec(value);
    if (!match) {
      return "Catalog revision must match YYYY-MM-DD.N with a positive suffix";
    }
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    if (!isValidCalendarDate(year, month, day)) {
      return "Catalog revision date must be a valid calendar date";
    }
    return undefined;
  }),
).pipe(Schema.brand("SeedCollectionRevision"));

export const hasUniqueCollectionIds = (
  collections: readonly { readonly id: string }[],
) => {
  if (
    new Set(collections.map((collection) => collection.id)).size !==
    collections.length
  ) {
    return "Seed collection IDs must be unique";
  }
  return undefined;
};

export type SeedCollectionRevisionEntry =
  typeof SeedCollectionRevisionEntry.Type;
export const SeedCollectionRevisionEntry = Schema.Struct({
  id: SeedCollectionId,
  revision: SeedCollectionRevision,
});

export type SeedCollectionRevisionEntries =
  typeof SeedCollectionRevisionEntries.Type;
export const SeedCollectionRevisionEntries = Schema.NonEmptyArray(
  SeedCollectionRevisionEntry,
).check(Schema.makeFilter(hasUniqueCollectionIds));
