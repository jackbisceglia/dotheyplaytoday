import { Layer, Schema } from "effect";
import { FetchHttpClient } from "effect/http";
import { vi } from "vitest";

const Payload = Schema.fromJsonString(
  Schema.Struct({
    from: Schema.String,
    to: Schema.String,
    subject: Schema.String,
    text: Schema.String,
    html: Schema.String,
    headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  }),
);

export const resendFetch = vi.fn<typeof globalThis.fetch>();

export const ResendFetchLayer = Layer.succeed(
  FetchHttpClient.Fetch,
  resendFetch,
);

export const respondWith = (status: number, body: unknown) => {
  resendFetch.mockImplementation(() =>
    Promise.resolve(Response.json(body, { status })),
  );
};

export const resetResendFetch = () => {
  resendFetch.mockReset();
  respondWith(200, { id: "email-id" });
};

export const sentEmails = async () =>
  Promise.all(
    resendFetch.mock.calls.map(async ([url, init]) => {
      const request = new Request(url, init);

      return {
        payload: Schema.decodeUnknownSync(Payload)(await request.text()),
        idempotencyKey: request.headers.get("idempotency-key"),
      };
    }),
  );
