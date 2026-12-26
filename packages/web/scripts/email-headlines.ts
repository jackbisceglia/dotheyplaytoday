// Renders every tiled email headline into `public/`. Run `pnpm assets:generate`
// after building core and data, whose dists this imports.

import { Resvg } from "@resvg/resvg-js";
import {
  HeadlineImageSize,
  buildHeadlineImagePath,
  type Lines,
} from "@dtpt/core/modules/email/headline";
import { confirmationLines } from "@dtpt/core/modules/email/transactional/confirmation";
import {
  signInCodeLines,
  signInLines,
} from "@dtpt/core/modules/email/transactional/sign-in";
import { dailyHeadlines } from "@dtpt/core/modules/notifier/themes/index";
import type { EmailThemeId } from "@dtpt/core/modules/notifier/themes/registry";
import { SubjectDetails } from "@dtpt/core/modules/subjects/schema";
import { weeklyDigestLines } from "@dtpt/core/modules/weekly-digest/email";
import { SeedCollections } from "@dtpt/data/seed/index";
import { Schema } from "effect";
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import satori, { type Font } from "satori";
import sharp from "sharp";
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
import {
  BAUBLE,
  CHRISTMAS,
  christmasGloss,
  christmasScene,
  type Decor,
  winterDecor,
} from "./holiday.ts";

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
/** Palette banners below this PSNR, in dB, ship in true color instead. */
const MIN_PSNR = 45;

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

type Surface = {
  readonly rim: string;
  readonly ledge: string;
  readonly top: string;
  readonly bottom: string;
};

/**
 * The site's primary button (`.btn-primary`) as a banner: a top-lit gradient,
 * a darker rim, a faint top highlight, and a 1px ledge.
 */
const raised = (
  { rim, ledge, top, bottom }: Surface,
  padTop: number,
  children: Node[],
): Node =>
  el(
    "div",
    {
      width: WIDTH * SCALE,
      height: HEIGHT * SCALE,
      display: "flex",
      position: "relative",
      borderRadius: 4 * SCALE,
      backgroundColor: ledge,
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
        padding: `${(padTop * SCALE).toString()}px ${(PAD_X * SCALE).toString()}px 0`,
        overflow: "hidden",
        border: `${SCALE.toString()}px solid ${rim}`,
        borderRadius: 4 * SCALE,
        backgroundImage: `linear-gradient(${top}, ${bottom})`,
      },
      children,
    ),
  );

const highlight = el("div", {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  height: SCALE,
  backgroundColor: "rgba(255, 255, 255, 0.2)",
});

/** The mascot, measured in from the banner's top-right corner. */
const cornerMascot = (size: number, inset: number) =>
  el(
    "div",
    {
      position: "absolute",
      top: (inset - 1) * SCALE,
      right: (inset - 1) * SCALE,
      display: "flex",
    },
    raisedMascot(size * SCALE),
  );

const kelly = {
  rim: "#0f7a3c",
  ledge: KELLY_DEEP,
  top: "#22b862",
  bottom: KELLY,
};

const kellyTile = (
  lines: Lines,
  size: number,
  emoji: Buffer | undefined,
  decor?: Decor,
) =>
  raised(kelly, decor?.padTop ?? 0, [
    ...(emoji === undefined ? [] : [glyph(emoji)]),
    highlight,
    ...(decor === undefined ? [] : [overlay(decor.under)]),
    cornerMascot(MASCOT, MASCOT_INSET),
    ...lines.map((text) => line(text, size)),
  ]);

const BAUBLE_GLYPH = 44;
const paintedGlyph = (emoji: Buffer): Node =>
  svgImage(emoji, BAUBLE_GLYPH * SCALE, BAUBLE_GLYPH * SCALE, {
    position: "absolute",
    left: (BAUBLE.x - BAUBLE_GLYPH / 2) * SCALE,
    top: (BAUBLE.y + 2 - BAUBLE_GLYPH / 2) * SCALE,
  });

/** Christmas Day: the emoji on a bauble hung from a pine branch. */
const christmasTile = (lines: Lines, size: number, emoji: Buffer | undefined) =>
  raised(CHRISTMAS, 0, [
    highlight,
    overlay(christmasScene({ width: WIDTH, height: FACE })),
    ...(emoji === undefined ? [] : [paintedGlyph(emoji)]),
    overlay(christmasGloss()),
    // Smaller than usual, to sit clear of the branch.
    cornerMascot(24, 9),
    ...lines.map((text) => line(text, size)),
  ]);

type Artwork = {
  readonly tile: (
    lines: Lines,
    size: number,
    emoji: Buffer | undefined,
  ) => Node;
  /** The widest each line may run. */
  readonly room: (line: number) => number;
};

const regular: Artwork = {
  tile: (lines, size, emoji) => kellyTile(lines, size, emoji),
  // The first line sits level with the mascot and must stop short of it; later
  // lines run to the padding.
  room: (line) =>
    WIDTH - PAD_X - (line === 0 ? MASCOT_INSET + MASCOT + MASCOT_GAP : PAD_X),
};

const winter = winterDecor({
  width: WIDTH,
  height: FACE,
  mascot: {
    x: WIDTH - (MASCOT_INSET - 1) - MASCOT,
    y: MASCOT_INSET - 1,
    size: MASCOT,
  },
});

const themed: Record<EmailThemeId, Artwork> = {
  winter: {
    ...regular,
    tile: (lines, size, emoji) => kellyTile(lines, size, emoji, winter),
  },
  christmas: {
    tile: christmasTile,
    // Every line stops short of the bauble.
    room: () => BAUBLE.x - BAUBLE.radius - 12 - PAD_X,
  },
};

/** Width in CSS pixels of one headline line at the given size. */
const measure = async (text: string, size: number) => {
  const svg = await satori(line(text, size), {
    width: WIDTH * SCALE * 4,
    height: size * SCALE * 2,
    fonts,
  });

  return (new Resvg(svg).getBBox()?.width ?? 0) / SCALE;
};

const fit = async (lines: Lines, room: Artwork["room"], file: string) => {
  for (let size = SIZE; size >= MIN_SIZE; size -= 1) {
    const measured = await Promise.all(
      lines.map((text) => measure(text, size)),
    );

    if (measured.every((width, index) => width <= room(index))) return size;
  }

  throw new Error(`${file} does not fit its tile at ${MIN_SIZE.toString()}px`);
};

const flatten = (png: Buffer) =>
  sharp(png).flatten({ background: "#ffffff" }).raw().toBuffer();

const psnr = (original: Buffer, encoded: Buffer) => {
  let squares = 0;

  for (let index = 0; index < original.length; index += 1) {
    squares += ((original[index] ?? 0) - (encoded[index] ?? 0)) ** 2;
  }

  return 10 * Math.log10((255 ** 2 * original.length) / squares);
};

/**
 * sharp stamps 72 DPI, which Outlook can size images by. Resvg's PNGs carry no
 * density, so drop the chunk: 9 bytes of data in 12 of framing.
 */
const withoutDensity = (png: Buffer) => {
  const start = png.indexOf("pHYs") - 4;
  return png.copyWithin(start, start + 21).subarray(0, -21);
};

/** An 8-bit palette PNG, or the original where 256 colors are too few. */
const compress = async (png: Buffer) => {
  const palette = withoutDensity(
    await sharp(png)
      .png({ palette: true, effort: 10, compressionLevel: 9 })
      .toBuffer(),
  );
  const quality = psnr(await flatten(png), await flatten(palette));

  return quality >= MIN_PSNR ? palette : png;
};

type Headline = {
  readonly lines: Lines;
  readonly variant?: string | undefined;
  readonly emoji?: string;
  readonly theme?: EmailThemeId | undefined;
};

const decodeDetails = Schema.decodeUnknownSync(SubjectDetails);

const daily = SeedCollections.flatMap((collection) =>
  collection.subjects.flatMap((subject): Headline[] => {
    const details = decodeDetails(subject.details);
    const emoji =
      details._tag === "sports_team" ? catalog.getSportsLogo(details) : "🥊";

    return dailyHeadlines(details).map((headline) => ({ ...headline, emoji }));
  }),
);

const headlines = [
  ...new Map(
    [
      { lines: signInLines },
      { lines: signInCodeLines },
      { lines: confirmationLines },
      { lines: weeklyDigestLines },
      ...daily,
    ].map((headline: Headline) => [
      buildHeadlineImagePath(headline.lines, headline.variant, headline.theme),
      headline,
    ]),
  ),
];

// Start clean so renamed or dropped headlines leave no stale images behind.
await rm(path.join(publicDir, "email/headlines"), {
  recursive: true,
  force: true,
});

const write = async (file: string, png: Buffer) => {
  const target = path.join(publicDir, file);

  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, await compress(png));
};

const writes: Promise<void>[] = [];

for (const [file, { lines, emoji, theme }] of headlines) {
  const artwork = theme === undefined ? regular : themed[theme];
  const size = await fit(lines, artwork.room, file);
  const svg = await satori(
    artwork.tile(
      lines,
      size,
      emoji === undefined ? undefined : await loadEmoji(emoji),
    ),
    { width: WIDTH * SCALE, height: HEIGHT * SCALE, fonts },
  );

  writes.push(write(file, new Resvg(svg).render().asPng()));
}

await Promise.all(writes);

console.log(`rendered ${headlines.length.toString()} email headlines`);
