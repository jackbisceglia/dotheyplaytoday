import { existsSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { Schema } from "effect";
import { buildHeadlineImagePath } from "@dtpt/core/modules/email/headline";
import { dailyHeadlines } from "@dtpt/core/modules/notifier/themes/index";
import { SubjectDetails } from "@dtpt/core/modules/subjects/schema";
import { weeklyDigestLines } from "@dtpt/core/modules/weekly-digest/email";

import { SeedCollections } from "./index.js";

const decodeDetails = Schema.decodeUnknownSync(SubjectDetails);

it("ships a valid headline PNG for every catalog subject, in every theme, and the weekly digest", () => {
  const headlines = new Set([
    buildHeadlineImagePath(weeklyDigestLines),
    ...SeedCollections.flatMap((collection) =>
      collection.subjects.flatMap(({ details }) =>
        dailyHeadlines(decodeDetails(details)).map(
          ({ lines, variant, theme }) =>
            buildHeadlineImagePath(lines, variant, theme),
        ),
      ),
    ),
  ]);
  for (const file of headlines) {
    const path = new URL(`../../../web/public/${file}`, import.meta.url);
    expect(existsSync(path), path.pathname).toBe(true);
    const png = readFileSync(path);
    expect(png.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([960, 298]);
    // True-color banners ran to 112KB; palette ones stay near 30KB.
    expect(png.length, path.pathname).toBeLessThan(48_000);
  }
});
