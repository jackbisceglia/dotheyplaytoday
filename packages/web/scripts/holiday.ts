// Holiday overlays for the email headline banner, drawn in CSS pixels over
// its face. `email-headlines.ts` places them around the mascot and copy.

import type { HeadlineSeason } from "@dtpt/core/modules/email/headline";

export type Decor = {
  /** Behind the mascot and copy. */
  readonly under: string;
  /** Over everything, for what sits on the mascot. */
  readonly over: string;
  /** Extra top padding so the copy clears the light strand. */
  readonly padTop: number;
};

type Frame = {
  readonly width: number;
  readonly height: number;
  /** The mascot's top-left corner and size. */
  readonly mascot: {
    readonly x: number;
    readonly y: number;
    readonly size: number;
  };
};

/** SVG markup with numeric coordinates interpolated as written. */
const svg = (
  strings: TemplateStringsArray,
  ...values: readonly (number | string)[]
) => String.raw({ raw: strings }, ...values.map(String));

/** A fixed scatter, so every banner and every run draws the same snow. */
const random = (seed: number) => {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
};

const snowflakes = (
  { width, height, mascot }: Frame,
  seed: number,
  count: number,
) => {
  const next = random(seed);
  // Clear of the strand, the mascot, and the team watermark at bottom right.
  const avoid = (x: number, y: number) =>
    y < 30 || (x > mascot.x - 12 && y < mascot.y + 40) || (x > 320 && y > 64);
  let out = "";

  for (let index = 0; index < count; index += 1) {
    const x = next() * width;
    const y = next() * height;
    const radius = 0.8 + next() * 1;
    const opacity = 0.3 + next() * 0.4;
    if (avoid(x, y)) continue;
    out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${radius.toFixed(2)}" fill="#fff" fill-opacity="${opacity.toFixed(2)}"/>`;
  }

  return out;
};

/** A drift along the bottom that thins to a dusting under the watermark. */
const drift = ({ width, height }: Frame, top: number, seed: number) => {
  const fadeFrom = 290;
  const next = random(seed);
  const strength = (x: number) =>
    x < fadeFrom ? 1 : Math.max(0.15, 1 - (x - fadeFrom) / 110);
  const base = (x: number) => top + (1 - strength(x)) * 6;
  let path = `M0 ${height.toString()} L0 ${top.toString()}`;

  for (let x = 0; x < width; ) {
    const span = 22 + next() * 30;
    const mid = x + span / 2;
    const end = x + span;
    const rise = (3 + next() * 7) * strength(mid);
    path += ` Q${mid.toFixed(1)} ${(base(mid) - rise).toFixed(1)} ${end.toFixed(1)} ${(base(end) + next() * 3 - 1.5).toFixed(1)}`;
    x = end;
  }

  return `<path d="${path} L${width.toString()} ${height.toString()} Z" fill="#fff"/>`;
};

const BULBS = ["#ff4b3e", "#ffc93c", "#5ab0ff", "#ff7fc8"] as const;

/** A sagging strand along the top; the mascot hangs where one bulb would. */
const lights = ({ width, mascot }: Frame) => {
  const span = 48;
  const sag = 9;
  const top = 3;
  let wire = `M-8 ${top.toString()}`;
  let bulbs = "";

  for (let x = -8, index = 0; x < width + span; x += span, index += 1) {
    wire += ` Q${(x + span / 2).toString()} ${(top + sag * 2).toString()} ${(x + span).toString()} ${top.toString()}`;

    const bx = x + span / 2;
    const by = top + sag + 1;
    if (bx > mascot.x - 6 && bx < mascot.x + mascot.size + 6) continue;

    const tone = index % BULBS.length;
    const tilt = index % 2 === 0 ? -14 : 14;
    bulbs += `<circle cx="${bx.toString()}" cy="${(by + 6).toString()}" r="11" fill="url(#glow${tone.toString()})"/>
<g transform="rotate(${tilt.toString()} ${bx.toString()} ${by.toString()})">
<rect x="${(bx - 2).toString()}" y="${(by - 1.5).toString()}" width="4" height="3.5" rx="0.8" fill="#1c241c"/>
<ellipse cx="${bx.toString()}" cy="${(by + 6).toString()}" rx="3.4" ry="4.8" fill="${BULBS[tone] ?? BULBS[0]}"/>
<ellipse cx="${(bx - 1.1).toString()}" cy="${(by + 4.4).toString()}" rx="1" ry="1.8" fill="#fff" fill-opacity=".55"/>
</g>`;
  }

  const glows = BULBS.map(
    (color, tone) =>
      `<radialGradient id="glow${tone.toString()}"><stop offset="0" stop-color="${color}" stop-opacity=".55"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`,
  ).join("");

  return `<defs>${glows}</defs><path d="${wire}" fill="none" stroke="#123b22" stroke-width="1.4"/>${bulbs}`;
};

const snowcap = ({ mascot: { x, y } }: Frame) =>
  svg`<path d="M${x - 1.5} ${y + 5} C${x - 2} ${y - 1} ${x + 4} ${y - 3} ${x + 9} ${y - 2} C${x + 14} ${y - 4} ${x + 22} ${y - 3} ${x + 26} ${y - 2} C${x + 31} ${y - 2} ${x + 34} ${y + 1} ${x + 33.5} ${y + 5} C${x + 31} ${y + 3} ${x + 30} ${y + 7} ${x + 27} ${y + 5} C${x + 24} ${y + 3} ${x + 22} ${y + 6} ${x + 18} ${y + 4.5} C${x + 14} ${y + 3} ${x + 11} ${y + 8} ${x + 7} ${y + 5} C${x + 4} ${y + 3} ${x + 1} ${y + 7} ${x - 1.5} ${y + 5} Z" fill="#fff"/>`;

const santaHat = ({ mascot: { x, y } }: Frame) =>
  svg`<g transform="rotate(-12 ${x + 14} ${y + 2})">
<path d="M${x + 1} ${y + 3} C${x + 4} ${y - 10} ${x + 18} ${y - 16} ${x + 34} ${y - 9} C${x + 38} ${y - 7} ${x + 39} ${y - 2} ${x + 38} ${y + 3} C${x + 33} ${y - 4} ${x + 28} ${y - 2} ${x + 27} ${y + 3} Z" fill="#d7372f"/>
<path d="M${x + 9} ${y - 6} C${x + 16} ${y - 11} ${x + 26} ${y - 12} ${x + 34} ${y - 9}" fill="none" stroke="#b02a23" stroke-width="1"/>
<rect x="${x - 1}" y="${y}" width="31" height="7" rx="3.5" fill="#fbfaf6"/>
<circle cx="${x + 38.5}" cy="${y + 4}" r="4" fill="#fbfaf6"/>
</g>`;

export const holidayDecor = (season: HeadlineSeason, frame: Frame): Decor => {
  const winter =
    snowflakes(frame, 23, 44) + drift(frame, 139, 5) + lights(frame);

  return {
    under: winter,
    over: season === "christmas" ? santaHat(frame) : snowcap(frame),
    padTop: 4,
  };
};
