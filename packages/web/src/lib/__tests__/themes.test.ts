import { afterEach, expect, it, vi } from "vitest";

import { activeThemes } from "../themes.js";

afterEach(() => {
  vi.useRealTimers();
});

const on = (date: string) => {
  vi.useFakeTimers({ now: new Date(date) });
  return activeThemes();
};

it("runs winter through December and adds Christmas on the 25th", () => {
  expect(on("2026-11-30T12:00:00Z")).toEqual([]);
  expect(on("2026-12-01T12:00:00Z")).toEqual(["winter"]);
  expect(on("2026-12-25T12:00:00Z")).toEqual(["winter", "christmas"]);
  expect(on("2027-01-01T12:00:00Z")).toEqual([]);
});
