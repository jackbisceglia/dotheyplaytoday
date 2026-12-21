import { describe, expect, it } from "@effect/vitest";
import { DateTime } from "effect";

import {
  dailyCopy,
  dailyHeadlines,
  themeOn,
  type EmailTheme,
} from "../themes/index.js";
import { fighter, notification } from "./fixtures.js";

const celtics = notification.subject.details;
const malott = fighter("Mike Malott").details;

const localDay = (instant: string, zone = "UTC") =>
  DateTime.makeZonedUnsafe(instant, { timeZone: zone });

/** A season opener: one league, one day, its own words. */
const opener: EmailTheme = {
  id: "winter",
  on: (day) => day === "2026-10-20",
  appliesTo: (subject) =>
    subject._tag === "sports_team" && subject.league.id === "nba",
  copy: (subject) =>
    subject._tag === "sports_team"
      ? { lines: [subject.name, "are back."] }
      : {},
};
const everyDay: EmailTheme = { id: "winter", on: () => true };

describe("email themes", () => {
  it.each([
    ["2026-11-30T17:00:00Z", "UTC", undefined],
    ["2026-12-01T17:00:00Z", "UTC", "winter"],
    // Christmas reaches Auckland first and Los Angeles last.
    ["2026-12-24T10:59:59Z", "Pacific/Auckland", "winter"],
    ["2026-12-24T11:00:00Z", "Pacific/Auckland", "christmas"],
    ["2026-12-25T11:00:00Z", "Pacific/Auckland", "winter"],
    ["2026-12-25T07:59:59Z", "America/Los_Angeles", "winter"],
    ["2026-12-25T08:00:00Z", "America/Los_Angeles", "christmas"],
    ["2026-12-26T07:59:59Z", "America/Los_Angeles", "christmas"],
    ["2026-12-26T08:00:00Z", "America/Los_Angeles", "winter"],
    ["2027-01-01T17:00:00Z", "UTC", "winter"],
    ["2027-01-02T17:00:00Z", "UTC", undefined],
    // Still November 30 in Los Angeles.
    ["2026-12-01T02:00:00Z", "America/Los_Angeles", undefined],
  ])("at %s in %s the theme is %s", (instant, zone, id) => {
    expect(themeOn(localDay(instant, zone), celtics)?.id).toBe(id);
  });

  it("takes the first theme that covers both the day and the subject", () => {
    const themes = [opener, everyDay];
    const openingDay = localDay("2026-10-20T17:00:00Z");

    expect(themeOn(openingDay, celtics, themes)).toBe(opener);
    expect(themeOn(openingDay, malott, themes)).toBe(everyDay);
    expect(themeOn(localDay("2026-10-21T17:00:00Z"), celtics, themes)).toBe(
      everyDay,
    );
  });

  it("overrides only the copy a theme names", () => {
    expect(dailyCopy(celtics)).toEqual({
      subject: "Celtics play today",
      lines: ["Celtics", "play today."],
    });
    expect(dailyCopy(celtics, opener)).toEqual({
      subject: "Celtics play today",
      lines: ["Celtics", "are back."],
    });
  });

  it("lists themed banners only for subjects the theme covers", () => {
    expect(dailyHeadlines(celtics, [opener])).toEqual([
      {
        lines: ["Celtics", "play today."],
        variant: "nba-BOS",
        theme: undefined,
      },
      { lines: ["Celtics", "are back."], variant: "nba-BOS", theme: "winter" },
    ]);
    expect(dailyHeadlines(malott, [opener])).toEqual([
      { lines: ["UFC is on", "today."], variant: undefined, theme: undefined },
    ]);
  });
});
