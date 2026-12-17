// Renders every tiled email headline into `public/`. Run `pnpm assets:generate`
// after building core and data, whose dists this imports.

import { Resvg } from "@resvg/resvg-js";
import {
  HeadlineImageSize,
  HeadlineSeasons,
  buildHeadlineImagePath,
  type HeadlineSeason,
  type Lines,
} from "@dtpt/core/modules/email/headline";
import { confirmationLines } from "@dtpt/core/modules/email/transactional/confirmation";
import {
  signInCodeLines,
  signInLines,
} from "@dtpt/core/modules/email/transactional/sign-in";
import {
  gameDayLines,
  gameDayVariant,
  kickoffLines,
  ufcLines,
} from "@dtpt/core/modules/notifier/email";
import type { SportTeamSubject } from "@dtpt/core/modules/subjects/variants/sport.schema";
import { weeklyDigestLines } from "@dtpt/core/modules/weekly-digest/email";
import { SeedCollections } from "@dtpt/data/seed/index";
import { Predicate } from "effect";
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import satori, { type Font } from "satori";
import { runnerImport } from "vite";

import {
  el,
  KELLY,
  KELLY_DEEP,
  loadEmoji,
  loadFont,
  raisedMascot,
  svgImage,
  type Node,
} from "./brand.ts";
import { type Decor, holidayDecor } from "./holiday.ts";

/** Drawn at twice the CSS size for dense screens. */
const SCALE = 2;
const PAD_X = 22;
const MASCOT = 32;
/** The mascot's inset from the banner's top-right corner. */
const MASCOT_INSET = 16;
/** The least room between the first line and the mascot. */
const MASCOT_GAP = 20;
/** Headlines start at this size and shrink only when a line would not fit. */
const SIZE = 44;
const MIN_SIZE = 32;
const GLYPH = 150;

const { width: WIDTH, height: HEIGHT } = HeadlineImageSize;
/** The banner face; the row beneath it is the 1px ledge. */
const FACE = HEIGHT - 1;

const publicDir = fileURLToPath(new URL("../public/", import.meta.url));

// The site's display face: Archivo at 112% width and 800 weight.
const font = await loadFont("ArchivoSemiExpanded-ExtraBold.ttf");
const fonts = [
  { name: "Archivo SemiExpanded", data: font, weight: 800, style: "normal" },
] satisfies Font[];

// The catalog is app source with extensionless `.js` imports, so load it
// through Vite rather than Node's type stripping.
const { module: catalog } = await runnerImport<
  typeof import("../src/lib/catalog/sports/index.ts")
>(
  fileURLToPath(new URL("../src/lib/catalog/sports/index.ts", import.meta.url)),
  {
    configFile: false,
    logLevel: "silent",
  },
);

const line = (text: string, size: number): Node =>
  el(
    "div",
    {
      display: "flex",
      fontFamily: "Archivo SemiExpanded",
      fontWeight: 800,
      fontSize: size * SCALE,
      lineHeight: 1,
      letterSpacing: -0.02 * size * SCALE,
      color: "#ffffff",
      whiteSpace: "nowrap",
    },
    text,
  );

/**
 * Home's selected tiles multiply the emoji into kelly at 35%. Neither Satori
 * nor resvg blends, so the emoji becomes black at 35% of its darkness, which
 * over kelly is that multiply: the darkest strokes deepen the green most.
 */
const multiplied = (svg: Buffer) => {
  // Inlined under the filter, so the file's prolog goes, and any DOCTYPE
  // entities (Illustrator exports declare its namespaces that way) expand.
  const entities = new Map(
    Array.from(
      svg.toString().matchAll(/<!ENTITY\s+(\w+)\s+"([^"]*)">/g),
      ([, name, value]) => [name, value] as const,
    ),
  );
  const source = svg
    .toString()
    .replace(/^[\s\S]*?(?=<svg[\s>])/, "")
    .replace(
      /&(\w+);/g,
      (entity, name: string) => entities.get(name) ?? entity,
    );

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="multiply" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -0.0744 -0.2503 -0.0253 0.35 0" />
    </filter>
  </defs>
  <g filter="url(#multiply)">${source}</g>
</svg>`;
};

const glyph = (svg: Buffer): Node =>
  svgImage(multiplied(svg), GLYPH * SCALE, GLYPH * SCALE, {
    position: "absolute",
    right: -4 * SCALE,
    bottom: -62 * SCALE,
    transform: "rotate(-8deg)",
  });

/** An SVG overlay across the banner face, drawn in CSS pixels. */
const overlay = (body: string): Node =>
  svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH.toString()} ${FACE.toString()}" width="${(WIDTH * SCALE).toString()}" height="${(FACE * SCALE).toString()}">${body}</svg>`,
    WIDTH * SCALE,
    FACE * SCALE,
    { position: "absolute", top: 0, left: 0 },
  );

const decorFor = (season: HeadlineSeason) =>
  holidayDecor(season, {
    width: WIDTH,
    height: FACE,
    mascot: {
      x: WIDTH - (MASCOT_INSET - 1) - MASCOT,
      y: MASCOT_INSET - 1,
      size: MASCOT,
    },
  });

/**
 * The site's primary button (`.btn-primary`) as a banner: a top-lit kelly
 * gradient, a darker rim, a faint top highlight, and a 1px kelly-deep ledge.
 */
const tile = (
  lines: Lines,
  size: number,
  emoji: Buffer | undefined,
  decor: Decor | undefined,
): Node =>
  el(
    "div",
    {
      width: WIDTH * SCALE,
      height: HEIGHT * SCALE,
      display: "flex",
      position: "relative",
      borderRadius: 4 * SCALE,
      backgroundColor: KELLY_DEEP,
    },
    el(
      "div",
      {
        position: "absolute",
        top: 0,
        left: 0,
        width: WIDTH * SCALE,
        height: FACE * SCALE,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: `${((decor?.padTop ?? 0) * SCALE).toString()}px ${(PAD_X * SCALE).toString()}px 0`,
        overflow: "hidden",
        border: `${SCALE.toString()}px solid #0f7a3c`,
        borderRadius: 4 * SCALE,
        backgroundImage: `linear-gradient(#22b862, ${KELLY})`,
      },
      [
        ...(emoji === undefined ? [] : [glyph(emoji)]),
        el("div", {
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: SCALE,
          backgroundColor: "rgba(255, 255, 255, 0.2)",
        }),
        ...(decor === undefined ? [] : [overlay(decor.under)]),
        el(
          "div",
          {
            position: "absolute",
            top: (MASCOT_INSET - 1) * SCALE,
            right: (MASCOT_INSET - 1) * SCALE,
            display: "flex",
          },
          raisedMascot(MASCOT * SCALE),
        ),
        ...lines.map((text) => line(text, size)),
        ...(decor === undefined ? [] : [overlay(decor.over)]),
      ],
    ),
  );

/** Width in CSS pixels of one headline line at the given size. */
const measure = async (text: string, size: number) => {
  const svg = await satori(line(text, size), {
    width: WIDTH * SCALE * 4,
    height: size * SCALE * 2,
    fonts,
  });

  return (new Resvg(svg).getBBox()?.width ?? 0) / SCALE;
};

/**
 * The first line sits level with the mascot and must stop short of it; later
 * lines run to the padding.
 */
const fit = async (lines: Lines, file: string) => {
  const widths = (index: number) =>
    WIDTH - PAD_X - (index === 0 ? MASCOT_INSET + MASCOT + MASCOT_GAP : PAD_X);

  for (let size = SIZE; size >= MIN_SIZE; size -= 1) {
    const measured = await Promise.all(
      lines.map((text) => measure(text, size)),
    );

    if (measured.every((width, index) => width <= widths(index))) return size;
  }

  throw new Error(`${file} does not fit its tile at ${MIN_SIZE.toString()}px`);
};

type Headline = {
  readonly lines: Lines;
  readonly variant?: string;
  readonly emoji?: string;
  readonly season?: HeadlineSeason;
};

/** Daily reminders also ship each season's artwork. */
const withSeasons = (headline: Headline): Headline[] => [
  headline,
  ...HeadlineSeasons.map((season) => ({ ...headline, season })),
];

const teams = SeedCollections.flatMap((collection) =>
  collection.subjects.flatMap((subject) =>
    Predicate.isTagged(subject.details, "sports_team")
      ? withSeasons({
          lines: gameDayLines(subject.details),
          variant: gameDayVariant(subject.details),
          // lint(anti-slop/require-safety-comment-for-type-assertion): Seed details only leave `apRank` optional, and getSportsLogo reads just the league id and abbreviation.
          emoji: catalog.getSportsLogo(subject.details as SportTeamSubject),
        })
      : [],
  ),
);

const headlines = [
  ...new Map(
    [
      { lines: signInLines },
      { lines: signInCodeLines },
      { lines: confirmationLines },
      { lines: weeklyDigestLines },
      { lines: kickoffLines, emoji: "🏈" },
      ...withSeasons({ lines: ufcLines, emoji: "🥊" }),
      ...teams,
    ].map((headline: Headline) => [
      buildHeadlineImagePath(headline.lines, headline.variant, headline.season),
      headline,
    ]),
  ),
];

// Start clean so renamed or dropped headlines leave no stale images behind.
await rm(path.join(publicDir, "email/headlines"), {
  recursive: true,
  force: true,
});

for (const [file, { lines, emoji, season }] of headlines) {
  const size = await fit(lines, file);
  const svg = await satori(
    tile(
      lines,
      size,
      emoji === undefined ? undefined : await loadEmoji(emoji),
      season === undefined ? undefined : decorFor(season),
    ),
    { width: WIDTH * SCALE, height: HEIGHT * SCALE, fonts },
  );
  const png = new Resvg(svg).render().asPng();
  const target = path.join(publicDir, file);

  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, png);
}

console.log(`rendered ${headlines.length.toString()} email headlines`);
