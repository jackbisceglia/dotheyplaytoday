import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

const read = (file: string) =>
  readFileSync(new URL(file, import.meta.url), "utf8");
const fonts = read("../fonts.css");
const styles = read("../global.css");

const values = (css: string, property: string) =>
  Array.from(
    css.matchAll(new RegExp(`${property}:\\s*([^;]+);`, "g")),
    (match) => match[1] ?? "",
  );

const fallbackStretches = fonts
  .split("@font-face")
  .filter((face) => face.includes('"Archivo Fallback"'))
  .flatMap((face) => values(face, "font-stretch"));

it("holds first paint for no other host's stylesheet or font", () => {
  expect(fonts + styles).not.toMatch(/(@import|url\()\s*"?(url\(")?https?:/);
});

it("uses only the widths and styles the trimmed fonts cover", () => {
  const stretches = new Set(values(styles, "font-stretch"));
  expect(stretches.size).toBeGreaterThan(0);
  expect(stretches).toEqual(new Set(fallbackStretches));
  for (const stretch of stretches) {
    expect(parseFloat(stretch)).toBeGreaterThanOrEqual(70);
    expect(parseFloat(stretch)).toBeLessThanOrEqual(125);
  }
  expect(values(styles, "font-style")).not.toContain("italic");
});
