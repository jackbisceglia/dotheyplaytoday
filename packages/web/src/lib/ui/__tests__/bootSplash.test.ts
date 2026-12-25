import { runInThisContext } from "node:vm";

import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { bootSplash } from "../bootSplash.js";

let dataset: Record<string, unknown>;

const boot = (pathname: string, hint: string | null) => {
  dataset = {};
  vi.stubGlobal("document", { documentElement: { dataset } });
  vi.stubGlobal("location", { pathname });
  vi.stubGlobal("localStorage", { getItem: () => hint });
  runInThisContext(bootSplash.script);
};

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it("shows the splash when the app is slow to arrive, and hands it over once", () => {
  boot("/home", "1");
  vi.advanceTimersByTime(700);
  const shownAt = Date.now();
  vi.advanceTimersByTime(1000);

  expect(bootSplash.takeOver()).toBe(shownAt);
  expect(dataset).toEqual({});
  expect(bootSplash.takeOver()).toBeUndefined();
});

it("never shows the splash once the app has taken over", () => {
  boot("/home", "1");
  vi.advanceTimersByTime(699);

  expect(bootSplash.takeOver()).toBeUndefined();
  vi.advanceTimersByTime(1000);
  expect(dataset).toEqual({});
});

it.each([
  ["a signed-out visitor", "/home", null],
  ["another page", "/", "1"],
])("never shows the splash for %s", (_name, pathname, hint) => {
  boot(pathname, hint);
  vi.advanceTimersByTime(5000);
  expect(dataset).toEqual({});
});
