import { DateTime, Schema } from "effect";

import { TaggedUnion } from "../../lib/effect/index.js";

/** Live-text headlines set the final word of the last line in kelly. */
export type Lines = typeof Lines.Type;
export const Lines = Schema.NonEmptyArray(Schema.String);

/**
 * A pre-rendered PNG of the brand's display type. No Gmail client loads web
 * fonts, and forced dark modes recolor text but leave images alone.
 */
export const TiledHeadline = Schema.TaggedStruct("tiled", {
  lines: Lines,
  image: Schema.String,
  href: Schema.String,
});

export const TextHeadline = Schema.TaggedStruct("text", { lines: Lines });

export type Headline = typeof Headline.Type;
export const Headline = TaggedUnion([TiledHeadline, TextHeadline]);

/**
 * CSS pixels, including the 1px ledge beneath the banner; the PNGs are drawn
 * at twice this.
 */
export const HeadlineImageSize = { width: 480, height: 149 } as const;

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Holiday artwork for the same copy: lights and snow, then a Santa hat. */
export const HeadlineSeasons = ["winter", "christmas"] as const;
export type HeadlineSeason = (typeof HeadlineSeasons)[number];

/**
 * The season on the recipient's calendar day: Christmas on December 25,
 * winter from December 1 through New Year's Day.
 */
export const headlineSeasonOn = (
  local: DateTime.Zoned,
): HeadlineSeason | undefined => {
  const monthDay = DateTime.formatIsoDate(local).slice(5);

  if (monthDay === "12-25") return "christmas";
  if (monthDay.startsWith("12-") || monthDay === "01-01") return "winter";
  return undefined;
};

/**
 * Named after the copy, so the email and `assets:generate` agree on the file.
 * A variant separates tiles that share copy but not artwork, such as two
 * leagues' Giants with different emoji. Seasonal artwork gets its own folder.
 */
export const buildHeadlineImagePath = (
  lines: Lines,
  variant?: string,
  season?: HeadlineSeason,
) =>
  `email/headlines/${season === undefined ? "" : `${season}/`}${slugify(lines.join(" "))}${variant === undefined ? "" : `--${slugify(variant)}`}.png`;

export const emphasize = (lines: Lines) =>
  lines.map((line, index) => {
    if (index < lines.length - 1) return { lead: line, accent: "" };

    const split = line.lastIndexOf(" ");

    return {
      lead: split === -1 ? "" : line.slice(0, split),
      accent: line.slice(split + 1),
    };
  });

export const makeTiledHeadline = (
  home: string,
  lines: Lines,
  variant?: string,
  season?: HeadlineSeason,
) =>
  TiledHeadline.make({
    lines,
    image: `${home.replace(/\/+$/, "")}/${buildHeadlineImagePath(lines, variant, season)}`,
    href: home,
  });
