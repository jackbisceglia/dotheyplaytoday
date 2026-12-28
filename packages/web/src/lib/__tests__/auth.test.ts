import { expect, test, vi } from "vitest";

import { auth, getSessionStatus, signOut } from "../auth.js";

const account = {
  session: { id: "session", expiresAt: "2030-01-01T00:00:00.000Z" },
  user: { id: "user", email: "fan@example.com" },
};

// The auth client reads its URL and captures fetch when it is created.
const fetch = vi.hoisted(() => {
  vi.stubEnv("VITE_API_URL_BASE", "https://api.example.com");
  const mock = vi.fn<typeof globalThis.fetch>();
  vi.stubGlobal("fetch", mock);
  return mock;
});

const respond = (response: Response) => {
  fetch.mockResolvedValueOnce(response);
};
const drop = () => {
  fetch.mockRejectedValueOnce(new TypeError("Failed to fetch"));
};

const refetch = async () => {
  await auth.useSession.get().refetch();
  return getSessionStatus(auth.useSession.get());
};

const signIn = async () => {
  respond(Response.json(account));
  expect(await refetch()).toBe("authenticated");
};

test("a failed first session check is unavailable", async () => {
  drop();
  expect(await refetch()).toBe("unavailable");
});

test("a failed refetch keeps the session it already has", async () => {
  await signIn();

  drop();
  expect(await refetch()).toBe("authenticated");

  respond(Response.json({}, { status: 500 }));
  expect(await refetch()).toBe("authenticated");
});

test.each([
  ["a null session", Response.json(null)],
  ["a 401", Response.json({}, { status: 401 })],
])("%s signs the user out at once", async (_name, response) => {
  await signIn();

  respond(response);
  expect(await refetch()).toBe("unauthenticated");
});

test("signing out drops the session without a refetch", async () => {
  await signIn();

  respond(Response.json({ success: true }));
  await signOut();
  expect(getSessionStatus(auth.useSession.get())).toBe("unauthenticated");
});

test("a failed sign-out keeps the session", async () => {
  await signIn();

  respond(Response.json({}, { status: 500 }));
  await signOut();
  expect(getSessionStatus(auth.useSession.get())).toBe("authenticated");
});
