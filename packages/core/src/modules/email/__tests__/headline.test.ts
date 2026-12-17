import { describe, expect, it } from "@effect/vitest";
import { DateTime } from "effect";

import {
  buildHeadlineImagePath,
  emphasize,
  headlineSeasonOn,
  makeTiledHeadline,
} from "../headline.js";

const localDay = (instant: string, zone: string) =>
  DateTime.makeZonedUnsafe(instant, { timeZone: zone });

describe("email headline", () => {
  it("names the image after the copy", () => {
    expect(buildHeadlineImagePath(["Knicks", "play today."])).toBe(
      "email/headlines/knicks-play-today.png",
    );
    expect(buildHeadlineImagePath(["Your sign-in", "link."])).toBe(
      "email/headlines/your-sign-in-link.png",
    );
  });

  it("separates tiles that share copy by variant", () => {
    expect(buildHeadlineImagePath(["Giants", "play today."], "nfl-NYG")).toBe(
      "email/headlines/giants-play-today--nfl-nyg.png",
    );
    expect(
      buildHeadlineImagePath(["Aggies", "play today."], "ncaaf-TA&M"),
    ).toBe("email/headlines/aggies-play-today--ncaaf-ta-m.png");
  });

  it("files seasonal artwork in its own folder", () => {
    expect(
      buildHeadlineImagePath(["Knicks", "play today."], "nba-NYK", "winter"),
    ).toBe("email/headlines/winter/knicks-play-today--nba-nyk.png");
  });

  it("picks the season from the recipient's calendar day", () => {
    expect(headlineSeasonOn(localDay("2026-11-30T17:00:00Z", "UTC"))).toBe(
      undefined,
    );
    expect(headlineSeasonOn(localDay("2026-12-01T17:00:00Z", "UTC"))).toBe(
      "winter",
    );
    expect(headlineSeasonOn(localDay("2026-12-25T17:00:00Z", "UTC"))).toBe(
      "christmas",
    );
    expect(headlineSeasonOn(localDay("2027-01-01T17:00:00Z", "UTC"))).toBe(
      "winter",
    );
    expect(headlineSeasonOn(localDay("2027-01-02T17:00:00Z", "UTC"))).toBe(
      undefined,
    );
    // Still Christmas Eve in Los Angeles at 02:00 UTC on the 25th.
    expect(
      headlineSeasonOn(localDay("2026-12-25T02:00:00Z", "America/Los_Angeles")),
    ).toBe("winter");
  });

  it("sets the final word of the last line as the accent", () => {
    expect(emphasize(["Knicks", "play today."])).toEqual([
      { lead: "Knicks", accent: "" },
      { lead: "play", accent: "today." },
    ]);
    expect(emphasize(["Your sign-in", "link."])).toEqual([
      { lead: "Your sign-in", accent: "" },
      { lead: "", accent: "link." },
    ]);
  });

  it("points tiled headlines at the image under the web root", () => {
    expect(
      makeTiledHeadline("https://example.com/", ["Knicks", "play today."]),
    ).toEqual({
      _tag: "tiled",
      lines: ["Knicks", "play today."],
      image: "https://example.com/email/headlines/knicks-play-today.png",
      href: "https://example.com/",
    });
  });
});
