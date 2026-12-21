// Holiday overlays for the email headline banner, drawn in CSS pixels over
// its face. `email-headlines.ts` places them around the mascot and copy.

export type Decor = {
  /** Behind the mascot and copy. */
  readonly under: string;
  /** Extra top padding so the copy clears the light strand. */
  readonly padTop: number;
};

type Face = { readonly width: number; readonly height: number };

type Frame = Face & {
  /** The mascot's top-left corner and size. */
  readonly mascot: {
    readonly x: number;
    readonly y: number;
    readonly size: number;
  };
};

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

export const winterDecor = (frame: Frame): Decor => ({
  under: snowflakes(frame, 23, 44) + drift(frame, 139, 5) + lights(frame),
  padTop: 4,
});

/** Christmas Day's red, on the same raised tile as the kelly one. */
export const CHRISTMAS = {
  rim: "#7d1220",
  ledge: "#5f0c18",
  top: "#bf2335",
  bottom: "#a5182b",
} as const;

/** The porcelain bauble; the subject's emoji is painted on it. */
export const BAUBLE = { x: 392, y: 91, radius: 39 } as const;

type Point = readonly [x: number, y: number];

const NEEDLES = [
  "#0b3a23",
  "#125033",
  "#1a6a41",
  "#2a8653",
  "#47a56c",
] as const;

/** A pine twig: slim tapered needles fanning forward off a bending stem. */
const twig = (
  next: () => number,
  [x0, y0]: Point,
  [cx, cy]: Point,
  [x1, y1]: Point,
  length: number,
) => {
  const count = Math.round(Math.hypot(x1 - x0, y1 - y0) / 0.9);
  const layers = NEEDLES.map((): string[] => []);

  for (let index = 0; index <= count; index += 1) {
    const t = index / count;
    const u = 1 - t;
    const x = u * u * x0 + 2 * u * t * cx + t * t * x1;
    const y = u * u * y0 + 2 * u * t * cy + t * t * y1;
    const along = Math.atan2(
      u * (cy - y0) + t * (y1 - cy),
      u * (cx - x0) + t * (x1 - cx),
    );

    for (const side of [-1, 1]) {
      const reach = length * (1 - 0.45 * t) * (0.7 + next() * 0.4);
      const angle = along + side * (0.35 + next() * 0.6) * (1 - 0.35 * t);
      const tone = Math.floor(next() * NEEDLES.length);
      const dx = Math.cos(angle);
      const dy = Math.sin(angle);
      const base = (sign: number) =>
        `${(x - dy * 0.75 * sign).toFixed(2)} ${(y + dx * 0.75 * sign).toFixed(2)}`;
      layers[tone]?.push(
        `M${base(1)} L${(x + dx * reach).toFixed(2)} ${(y + dy * reach).toFixed(2)} L${base(-1)} Z`,
      );
    }
  }

  return layers;
};

/** A bough over the bauble, clear of the headline and the mascot's corner. */
const bough = () => {
  const next = random(29);
  const twigs = [
    twig(next, [398, -10], [360, 4], [326, 4], 15),
    twig(next, [384, -10], [412, 4], [434, 3], 13),
    twig(next, [396, -12], [372, 12], [346, 17], 16),
    twig(next, [388, -12], [404, 12], [424, 20], 15),
    twig(next, [398, -12], [388, 8], [374, 26], 15),
    twig(next, [388, -12], [396, 10], [405, 27], 14),
  ];

  // Drawn dark to light, so the lit needles always sit on top.
  return NEEDLES.map(
    (color, tone) =>
      `<path fill="${color}" d="${twigs
        .map((layers) => layers[tone] ?? [])
        .flat()
        .join("")}"/>`,
  ).join("");
};

const berry = (x: number, y: number, radius: number) =>
  `<circle cx="${x.toString()}" cy="${y.toString()}" r="${radius.toString()}" fill="url(#berry)"/>`;

const candle = (x: number, y: number) =>
  `<circle cx="${x.toString()}" cy="${y.toString()}" r="8" fill="url(#candle)"/><circle cx="${x.toString()}" cy="${y.toString()}" r="1.7" fill="#fffaf0"/>`;

const stripes = ({ width, height }: Face) => {
  let lines = "";

  for (let x = -height; x < width; x += 34) {
    lines += `M${x.toString()} ${height.toString()} l${height.toString()} ${(-height).toString()} `;
  }

  return `<path d="${lines}" fill="none" stroke="#fff1d8" stroke-width="3" stroke-opacity=".06"/>`;
};

const stops = (...colors: readonly (readonly [number, string, number?])[]) =>
  colors
    .map(
      ([offset, color, opacity = 1]) =>
        `<stop offset="${offset.toString()}" stop-color="${color}" stop-opacity="${opacity.toString()}"/>`,
    )
    .join("");

/** The gold cap: a domed crown over a ribbed, scalloped collar. */
const cap = () => {
  const { x, y, radius } = BAUBLE;
  const at = `translate(${x.toString()} ${(y - radius).toString()})`;

  return `<g transform="${at}">
<circle cy="-9.5" r="2.9" fill="none" stroke="url(#gold)" stroke-width="1.3"/>
<path d="M-4.6 -4.2 C-4.6 -7.4 4.6 -7.4 4.6 -4.2 Z" fill="url(#gold)"/>
<path d="M-7 -4.4 H7 V1.4 Q5.6 3.4 4.2 1.8 Q2.8 3.8 1.4 2.1 Q0 4 -1.4 2.1 Q-2.8 3.8 -4.2 1.8 Q-5.6 3.4 -7 1.4 Z" fill="url(#gold)"/>
<path d="M-4.2 -3.6 V1.4 M-1.4 -3.6 V1.7 M1.4 -3.6 V1.7 M4.2 -3.6 V1.4" stroke="#7d5518" stroke-opacity=".45" stroke-width=".7"/>
<path d="M-7 -4 H7" stroke="#fff3cd" stroke-opacity=".8" stroke-width=".7"/>
</g>`;
};

/** Behind the emoji: striped red, the bough, and the hanging bauble. */
export const christmasScene = (face: Face) => {
  const { x, y, radius } = BAUBLE;
  const [cx, r] = [x.toString(), radius.toString()];

  return `<defs>
<filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
<radialGradient id="candle">${stops([0, "#ffe2a0", 0.9], [0.35, "#ffc65c", 0.4], [1, "#ffc65c", 0])}</radialGradient>
<radialGradient id="berry" cx=".35" cy=".3" r=".75">${stops([0, "#ffb3b0"], [0.25, "#ef4a55"], [1, "#9c1524"])}</radialGradient>
<linearGradient id="gold" x1="0" y1="0" x2="1" y2="0">${stops([0, "#a87526"], [0.28, "#fbe7a9"], [0.55, "#d9a849"], [0.8, "#f3d283"], [1, "#94651f"])}</linearGradient>
<radialGradient id="ball" cx=".4" cy=".34" r=".72">${stops([0, "#fdf8f5"], [0.5, "#f8f0ec"], [0.8, "#ead8d2"], [1, "#c99693"])}</radialGradient>
</defs>
${stripes(face)}
<g filter="url(#soft)" opacity=".38"><g transform="translate(3 6)">${bough()}</g><circle cx="${(x + 4).toString()}" cy="${(y + 8).toString()}" r="${r}" fill="#3d050d"/></g>
<path d="M${cx} 0 V${(y - radius - 11).toString()}" stroke="#ecd08a" stroke-width="1.1"/>
${bough()}
${berry(366, 8, 3.4)}${berry(372.5, 11.5, 2.9)}${berry(415, 9, 3)}
${candle(344, 9)}${candle(384, 17)}${candle(402, 8)}${candle(428, 9)}
<circle cx="${cx}" cy="${y.toString()}" r="${r}" fill="url(#ball)"/>
${cap()}`;
};

/** Over the emoji: the sphere's shading and the light catching its glaze. */
export const christmasGloss = () => {
  const { x, y, radius } = BAUBLE;
  const at = `translate(${x.toString()} ${y.toString()}) scale(${radius.toString()})`;

  return `<defs>
<filter id="haze" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation=".05"/></filter>
<radialGradient id="shade" cx=".37" cy=".31" r=".74">${stops([0.55, "#6b1a22", 0], [0.85, "#6b1a22", 0.1], [1, "#6b1a22", 0.3])}</radialGradient>
<linearGradient id="glaze" x1="0" y1="0" x2="0" y2="1">${stops([0, "#ffffff", 0.95], [1, "#ffffff", 0])}</linearGradient>
</defs>
<g transform="${at}">
<circle r="1" fill="url(#shade)"/>
<ellipse cx="-.36" cy="-.62" rx=".36" ry=".2" transform="rotate(-30 -.36 -.62)" fill="url(#glaze)" filter="url(#haze)"/>
<path d="M.32 .88 A.94 .94 0 0 0 .88 .32 A1.12 1.12 0 0 1 .32 .88 Z" fill="#ffd9d2" fill-opacity=".75" filter="url(#haze)"/>
</g>`;
};
