import { describe, expect, it } from "@effect/vitest";

import {
  buildHeadlineImagePath,
  emphasize,
  makeTiledHeadline,
} from "../headline.js";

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

  it("files themed artwork in its own folder", () => {
    expect(
      buildHeadlineImagePath(["Knicks", "play today."], "nba-NYK", "winter"),
    ).toBe("email/headlines/winter/knicks-play-today--nba-nyk.png");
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
      backing: "#169b4d",
      href: "https://example.com/",
    });
  });
});
