import { query } from "@solidjs/router";
import { Result } from "effect";

import { withApiResult } from "./api.js";

// Query results cross the SSR boundary, which keeps only own properties. A
// `Result` would lose its tag there and a failure would hydrate as a success,
// so a failed load is a plain `null`.
const loadSubjects = async () => {
  const result = await withApiResult((api) => api.subjects.list());

  if (import.meta.env.SSR && Result.isFailure(result)) {
    console.error("Failed to load the subject catalog", result.failure);
  }

  return Result.getOrNull(result);
};

export const getSubjects = query(loadSubjects, "subjects");

export type SubjectsResult = Awaited<ReturnType<typeof loadSubjects>>;
