import { Api } from "@dtpt/core/contracts/api";
import { Subjects } from "@dtpt/core/modules/subjects/service";
import { Effect } from "effect";
import { HttpEffect, HttpServerResponse } from "effect/http";
import { HttpApiBuilder, HttpApiError } from "effect/http-api";

const UnexpectedErrorTags = ["DatabaseReadError", "SchemaError"] as const;

const withSubjectCache = HttpEffect.withPreResponseHandler(
  (request, response) => {
    const list = Api.groups.subjects.endpoints.list;
    if (
      request.method !== list.method ||
      request.url !== list.path ||
      response.status !== 200
    ) {
      return Effect.succeed(response);
    }

    return Effect.succeed(
      HttpServerResponse.setHeader(
        // A cached copy would replay the timing of the request that filled it.
        HttpServerResponse.removeHeader(response, "server-timing"),
        "cache-control",
        "public, max-age=0, s-maxage=3600",
      ),
    );
  },
);

export const SubjectsGroupLayer = HttpApiBuilder.group(
  Api,
  "subjects",
  Effect.fn("SubjectsHttpApi.group")(function* (handlers) {
    const subjects = yield* Subjects;

    return handlers.handle(
      "list",
      Effect.fn("SubjectsHttpApi.list")(
        function* () {
          return yield* subjects.list();
        },
        Effect.tapErrorTag(UnexpectedErrorTags, (e) =>
          Effect.logError("subjects: unexpected failure", {
            error: e.message,
          }),
        ),
        Effect.catchTag(UnexpectedErrorTags, () =>
          Effect.fail(new HttpApiError.InternalServerError({})),
        ),
        withSubjectCache,
      ),
    );
  }),
);
