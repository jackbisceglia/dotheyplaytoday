// Shared pieces for the image renderers (`og.ts`, `email-headlines.ts`).
// Colors mirror `src/styles/global.css`; the mascot mirrors `favicon.svg`.

import type { ReactElement, ReactNode } from "react";
import { exactOptional } from "@dtpt/core/lib/utils";
import * as Base64 from "effect/encoding/Base64";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const PAPER = "#f8f6f0";
export const INK = "#131711";
export const KELLY = "#169b4d";
export const KELLY_DEEP = "#0c6b34";
export const KELLY_WASH = "#e2f3e7";
export const MUTED = "rgba(19, 23, 17, 0.72)";

const assetsDir = fileURLToPath(new URL("../assets/", import.meta.url));

/** Downloads a binary once into the gitignored `assets/` cache. */
async function cached(file: string, url: string): Promise<Buffer> {
  const target = path.join(assetsDir, file);
  const hit = await stat(target).then(
    () => true,
    () => false,
  );

  if (!hit) {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(
        `Failed to download ${url}: ${response.status.toString()}`,
      );
    }

    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, new Uint8Array(await response.arrayBuffer()));
  }

  return readFile(target);
}

// Satori cannot parse the variable Archivo the site loads, so cache static cuts.
export const loadFont = (file: string) =>
  cached(
    `fonts/${file}`,
    `https://cdn.jsdelivr.net/gh/Omnibus-Type/Archivo@master/fonts/ttf/${file}`,
  );

/** Noto Color Emoji artwork, named by the emoji's codepoint sequence. */
export const loadEmoji = (emoji: string) => {
  const code = Array.from(emoji, (char) =>
    (char.codePointAt(0) ?? 0).toString(16),
  ).join("_");

  return cached(
    `emoji/${code}.svg`,
    `https://fonts.gstatic.com/s/e/notoemoji/latest/${code}/emoji.svg`,
  );
};

// Hand-built element objects: this package's `jsx` config targets Solid.
export type Style = Record<string, unknown>;
export type Node = ReactNode;
type ElementProps = { style: Style; children?: Node };

export const el = (
  type: string,
  style: Style,
  children?: Node,
): ReactElement<ElementProps> => ({
  type,
  key: null,
  props: { style, ...exactOptional(children, (children) => ({ children })) },
});

const face = (frame: string) => `<defs>
    <clipPath id="frame"><rect width="32" height="32" rx="5" /></clipPath>
    <clipPath id="head"><circle cx="12" cy="27.5" r="19" /></clipPath>
  </defs>
  <g clip-path="url(#frame)">
    <rect width="32" height="32" fill="${frame}" />
    <circle cx="12" cy="27.5" r="19" fill="${KELLY}" />
    <g clip-path="url(#head)">
      <rect x="-8" y="11.6" width="40" height="3.7" fill="${PAPER}" />
    </g>
    <circle cx="6.1" cy="17.25" r="3.85" fill="${KELLY_DEEP}" />
    <circle cx="17.1" cy="17.25" r="3.85" fill="${KELLY_DEEP}" />
    <circle cx="6.5" cy="16.8" r="3.7" fill="${PAPER}" />
    <circle cx="17.5" cy="16.8" r="3.7" fill="${PAPER}" />
    <circle cx="7.9" cy="15.7" r="1.7" fill="${INK}" />
    <circle cx="18.7" cy="15.7" r="1.7" fill="${INK}" />
  </g>`;

export const svgImage = (
  svg: string | Buffer,
  width: number,
  height: number,
  style: Style = { display: "flex" },
): Node => ({
  type: "img",
  key: null,
  props: {
    src: `data:image/svg+xml;base64,${Base64.encode(svg)}`,
    width,
    height,
    style,
  },
});

export const mascot = (size: number): Node =>
  svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="${size.toString()}" height="${size.toString()}">
  ${face(INK)}
</svg>`,
    size,
    size,
  );

/**
 * The mascot as one of the site's raised dark buttons (`.header-cta-solid`):
 * a darker rim, a top-lit ink gradient, a faint top highlight, and a 1px
 * ledge beneath, which makes it one unit taller than wide.
 */
export const raisedMascot = (size: number): Node => {
  const height = (size * 33) / 32;

  return svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 33" width="${size.toString()}" height="${height.toString()}">
  <defs>
    <linearGradient id="ink" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34352f" /><stop offset="1" stop-color="${INK}" /></linearGradient>
    <clipPath id="inner"><rect x="1" y="1" width="30" height="30" rx="4" /></clipPath>
  </defs>
  <rect y="1" width="32" height="32" rx="5" fill="#000" fill-opacity="0.2" />
  <rect width="32" height="32" rx="5" fill="#0d0d0c" />
  <g clip-path="url(#inner)">
    <g transform="translate(1 1) scale(0.9375)">${face("url(#ink)")}</g>
    <rect x="1" y="1" width="30" height="1" fill="#fff" fill-opacity="0.12" />
  </g>
</svg>`,
    size,
    height,
  );
};
