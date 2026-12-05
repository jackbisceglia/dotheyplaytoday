import { SubjectsResponse } from "@dtpt/core/contracts/subjects";
import { Effect, Schema } from "effect";
import { Command, Query } from "effect/ui";

import { withApiClient } from "../api.js";

const SubjectsLoadFailed = "SubjectsLoadFailed";

export class GetSubjects extends Query.Service<GetSubjects>()("GetSubjects", {
  success: SubjectsResponse,
  error: Schema.Literal(SubjectsLoadFailed),
  staleTime: "5 minutes",
}) {
  static readonly layer = this.toLayer(() =>
    withApiClient((api) => api.subjects.list()).pipe(
      Effect.mapError((): typeof SubjectsLoadFailed => SubjectsLoadFailed),
    ),
  );
}

export class RetrySubjects extends Command.Service<RetrySubjects>()(
  "RetrySubjects",
  {
    success: Schema.Void,
    invalidates: () => [GetSubjects],
  },
) {
  static readonly layer = this.toLayer(() => Effect.void);
}
