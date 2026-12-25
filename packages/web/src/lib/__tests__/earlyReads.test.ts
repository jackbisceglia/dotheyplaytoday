import { runInThisContext } from "node:vm";

import { afterEach, beforeEach, expect, it, vi } from "vitest";

const fetch = vi.fn<typeof globalThis.fetch>();
const user = (email: string) =>
  Response.json({ email, timezone: "America/New_York" });

const requested = () =>
  fetch.mock.calls.map(([input]) =>
    (input instanceof Request ? input.url : input.toString()).replace(
      "https://api.example.com",
      "",
    ),
  );

const load = async (pathname: string, hint: string | null) => {
  vi.stubGlobal("location", { pathname });
  vi.stubGlobal("localStorage", { getItem: () => hint });
  const { earlyReads } = await import("../earlyReads.js");
  runInThisContext(earlyReads.script);
  const { withApiClient } = await import("../api.js");
  const { auth } = await import("../auth.js");
  return { withApiClient, auth };
};

beforeEach(() => {
  vi.resetModules();
  vi.stubEnv("SSR", false);
  vi.stubEnv("VITE_API_URL_BASE", "https://api.example.com");
  vi.stubEnv("VITE_API_URL_PORT", undefined);
  vi.stubGlobal("fetch", fetch);
  fetch.mockReset().mockImplementation((input) => {
    const url = input instanceof Request ? input.url : input.toString();
    if (url.endsWith("/user")) return Promise.resolve(user("a@example.com"));
    return Promise.resolve(Response.json(url.includes("/auth/") ? null : []));
  });
});

afterEach(() => {
  globalThis.dtptEarlyReads = undefined;
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

it("answers the first dashboard reads and session check, once each", async () => {
  const { withApiClient, auth } = await load("/home", "1");
  const early = [
    "/api/auth/get-session",
    "/api/user",
    "/api/user/subscription",
    "/api/user/events",
  ];
  expect(requested()).toEqual(early);
  expect(fetch.mock.calls.every(([, init]) => init?.credentials)).toBe(true);

  await auth.getSession();
  await withApiClient((api) => api.user.get());
  await withApiClient((api) => api.subscription.list());
  await withApiClient((api) => api.events.list({ query: {} }));
  expect(requested()).toEqual(early);

  await withApiClient((api) => api.user.get());
  expect(requested()).toEqual([...early, "/api/user"]);
});

it("never answers with a response from before the account changed", async () => {
  const { withApiClient, auth } = await load("/home", "1");

  await auth.signIn.emailOtp({ email: "b@example.com", otp: "123456" });
  fetch.mockResolvedValueOnce(user("b@example.com"));

  const { email } = await withApiClient((api) => api.user.get());
  expect(email).toBe("b@example.com");
});

it("asks again when an early read failed", async () => {
  fetch.mockRejectedValueOnce(new TypeError("Failed to fetch"));
  const { auth } = await load("/home", "1");

  const { error } = await auth.getSession();
  expect(error).toBeNull();
  expect(requested().at(-1)).toBe("/api/auth/get-session");
});

it("asks again when an early read was refused", async () => {
  fetch
    .mockResolvedValueOnce(Response.json(null))
    .mockResolvedValueOnce(new Response(null, { status: 401 }));
  const { withApiClient } = await load("/home", "1");

  const { email } = await withApiClient((api) => api.user.get());
  expect(email).toBe("a@example.com");
});

it("does not answer a request that was cancelled", async () => {
  await load("/home", "1");
  const { earlyReads } = await import("../earlyReads.js");
  fetch.mockImplementation((_input, init) =>
    init?.signal?.aborted
      ? Promise.reject(new DOMException("Aborted", "AbortError"))
      : Promise.resolve(Response.json(null)),
  );

  await expect(
    earlyReads.fetch("https://api.example.com/api/auth/get-session", {
      method: "GET",
      signal: AbortSignal.abort(),
    }),
  ).rejects.toThrow("Aborted");
});

it.each([
  ["a signed-out visitor", "/home", null],
  ["another page", "/", "1"],
])("starts nothing for %s", async (_name, pathname, hint) => {
  await load(pathname, hint);
  expect(fetch).not.toHaveBeenCalled();
});
