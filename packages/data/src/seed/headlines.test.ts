import { existsSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { Predicate } from "effect";
import { buildHeadlineImagePath } from "@dtpt/core/modules/email/headline";
import {
  gameDayLines,
  gameDayVariant,
} from "@dtpt/core/modules/notifier/email";
import { weeklyDigestLines } from "@dtpt/core/modules/weekly-digest/email";

import { SeedCollections } from "./index.js";

it("ships a valid headline PNG for every catalog team and the weekly digest", () => {
  const headlines = [
    buildHeadlineImagePath(weeklyDigestLines),
    ...SeedCollections.flatMap((collection) =>
      collection.subjects.flatMap((subject) =>
        Predicate.isTagged(subject.details, "sports_team")
          ? [
              buildHeadlineImagePath(
                gameDayLines(subject.details),
                gameDayVariant(subject.details),
              ),
            ]
          : [],
      ),
    ),
  ];
  for (const file of headlines) {
    const path = new URL(`../../../web/public/${file}`, import.meta.url);
    expect(existsSync(path), path.pathname).toBe(true);
    const png = readFileSync(path);
    expect(png.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([960, 298]);
  }
});
