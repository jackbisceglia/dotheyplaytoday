import { Subjects, type EventId } from "@dtpt/core";
import { Effect, Schema } from "effect";

import type { MmaEventSeed, MmaSubjectSeed } from "../schema/mma.js";

export class InvalidMmaSeed extends Schema.TaggedError<InvalidMmaSeed>()(
  "InvalidMmaSeed",
  { message: Schema.String },
) {}

export const validateMmaSubjects = Effect.fn("DataSeed.validateMmaSubjects")(
  function* (mmaSubjects: readonly MmaSubjectSeed[]) {
    if (mmaSubjects.length === 0) return;

    const subjects = yield* Subjects;
    const existing = yield* subjects.list({
      ids: mmaSubjects.map((subject) => subject.id),
    });
    const existingTagsById = new Map(
      existing.map((subject) => [subject.id, subject._tag] as const),
    );

    for (const subject of mmaSubjects) {
      const existingTag = existingTagsById.get(subject.id);

      if (existingTag && existingTag !== subject._tag) {
        return yield* new InvalidMmaSeed({
          message: "Subject ID belongs to another subject type",
        });
      }
    }
  },
);

export const validateMmaEvent = Effect.fn("DataSeed.validateMmaEvent")(
  function* (event: MmaEventSeed, persistedId: EventId) {
    if (persistedId !== event.id) {
      return yield* new InvalidMmaSeed({
        message: "Source identity must retain its allocated card ID",
      });
    }
  },
);
