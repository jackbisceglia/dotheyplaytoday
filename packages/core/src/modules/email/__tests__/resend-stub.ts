import { once } from "node:events";
import { createServer, type IncomingHttpHeaders } from "node:http";

import type { EmailError } from "../errors.js";
import type { StubResponse } from "./resend-sdk-cases.js";

type StubRequest = {
  readonly method: string | undefined;
  readonly path: string | undefined;
  readonly headers: IncomingHttpHeaders;
  readonly body: string;
};

/** Headers that belong to Node's fetch or the stub's address. */
const transportHeaders = new Set([
  "accept",
  "accept-encoding",
  "accept-language",
  "connection",
  "host",
  "sec-fetch-mode",
]);

export const startResendStub = async (responses: readonly StubResponse[]) => {
  const requests: StubRequest[] = [];

  const server = createServer((request, response) => {
    const chunks: Buffer[] = [];

    request.on("data", (chunk: Buffer) => chunks.push(chunk));
    request.on("end", () => {
      const reply = responses[Math.min(requests.length, responses.length - 1)];

      requests.push({
        method: request.method,
        path: request.url,
        headers: Object.fromEntries(
          Object.entries(request.headers).filter(
            ([name]) => !transportHeaders.has(name),
          ),
        ),
        body: Buffer.concat(chunks).toString("utf8"),
      });

      if (reply === undefined || reply === "drop") {
        request.socket.destroy();
        return;
      }

      if (reply.truncated) {
        response.writeHead(reply.status, {
          "content-length": Buffer.byteLength(reply.body) + 100,
        });
        response.write(reply.body, () => request.socket.destroy());
        return;
      }

      response.writeHead(reply.status).end(reply.body);
    });
  });

  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();

  if (address === null || typeof address === "string") {
    throw new Error("Expected the Resend stub to listen on a port");
  }

  return {
    url: `http://127.0.0.1:${address.port.toString()}`,
    requests,
    close: () => {
      server.closeAllConnections();
      server.close();
    },
  };
};

export const describeEmailError = (error: EmailError) =>
  error._tag === "EmailResponseError"
    ? {
        tag: error._tag,
        code: error.code,
        statusCode: error.statusCode,
        message: error.message,
      }
    : { tag: error._tag, message: error.message };
