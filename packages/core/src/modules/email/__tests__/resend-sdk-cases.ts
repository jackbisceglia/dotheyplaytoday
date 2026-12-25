import type { EmailRendered } from "../render.js";

type RequestCase = {
  readonly idempotencyKey: string;
  readonly rendered: EmailRendered;
};

export type StubResponse =
  | {
      readonly status: number;
      readonly body: string;
      readonly truncated?: boolean;
    }
  | "drop";

const plain: EmailRendered = {
  subject: "Celtics play today",
  body: { text: "4:00 PM EDT", html: "<p>4:00 PM EDT</p>" },
};

export const requestCases = new Map<string, RequestCase>(
  Object.entries({
    operational: { idempotencyKey: "feedback:2026-12-25", rendered: plain },
    unsubscribable: {
      idempotencyKey: "00000000-0000-4000-8000-000000000401:2026-05-24T13:00Z",
      rendered: {
        ...plain,
        metadata: {
          unsubscribe: "https://example.com/unsubscribe/t?a=1&b=%20",
        },
      },
    },
    "special characters": {
      idempotencyKey: "special",
      rendered: {
        subject: `🏀 "Knicks" & Nets' \\ Montréal – 東京`,
        body: {
          text: "tab\there\r\nline\u2028separator\u0000 👨‍👩‍👧‍👦 e\u0301",
          html: `<a href="https://example.com/?a=1&amp;b='2'">“🏈”</a></script>`,
        },
      },
    },
    "long HTML": {
      idempotencyKey: "long",
      rendered: {
        ...plain,
        body: {
          text: plain.body.text,
          html: `<p class="row">🏒 Bruins &bull; 7:00 PM</p>\n`.repeat(400),
        },
      },
    },
  } satisfies Record<string, RequestCase>),
);

const providerError = (status: number, name: string): StubResponse => ({
  status,
  body: JSON.stringify({ statusCode: status, name, message: `Why: ${name}` }),
});

const success: StubResponse = { status: 200, body: '{"id":"email-id"}' };

/** Responses are served in order; the last one repeats. */
export const responseCases = new Map<string, readonly StubResponse[]>(
  Object.entries({
    success: [success],
    "201 success": [{ status: 201, body: "{}" }],
    "400 invalid key": [providerError(400, "invalid_idempotency_key")],
    "401 bad API key": [providerError(401, "validation_error")],
    "409 idempotency conflict": [
      providerError(409, "invalid_idempotent_request"),
    ],
    "422 validation": [providerError(422, "validation_error")],
    "429 quota": [providerError(429, "daily_quota_exceeded")],
    "429 burst": [providerError(429, "rate_limit_exceeded")],
    "429 then success": [providerError(429, "rate_limit_exceeded"), success],
    "500 burst": [providerError(500, "internal_server_error")],
    "500 twice then success": [
      providerError(500, "application_error"),
      providerError(503, "service_unavailable"),
      success,
    ],
    "500 then 422": [
      providerError(500, "application_error"),
      providerError(422, "validation_error"),
    ],
    "body status overrides HTTP status": [
      {
        status: 400,
        body: '{"statusCode":null,"name":"validation_error","message":"No status"}',
      },
    ],
    "403 plain text": [{ status: 403, body: "error code: 1010" }],
    "502 HTML": [{ status: 502, body: "<html>Bad gateway</html>" }],
    "500 empty": [{ status: 500, body: "" }],
    "200 malformed": [{ status: 200, body: '{"id":' }],
    "200 empty": [{ status: 200, body: "" }],
    "200 truncated": [{ status: 200, body: '{"id":', truncated: true }],
    "dropped connection": ["drop"],
    "dropped then success": ["drop", success],
  } satisfies Record<string, readonly StubResponse[]>),
);
