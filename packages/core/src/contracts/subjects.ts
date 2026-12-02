import { Schema } from "effect";
import {
  HttpApi,
  HttpApiEndpoint,
  HttpApiError,
  HttpApiGroup,
} from "effect/http-api";

import { Subject } from "../modules/subjects/schema.js";

export const SubjectsResponse = Schema.Array(Subject);

export const SubjectsApi = HttpApi.make("subjects").add(
  HttpApiGroup.make("subjects").add(
    HttpApiEndpoint.get("list", "/subjects", {
      success: SubjectsResponse,
      error: HttpApiError.InternalServerError,
    }),
  ),
);
