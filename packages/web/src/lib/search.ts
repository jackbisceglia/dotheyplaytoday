// Lowercase Latin letters that NFKD leaves whole, by the ASCII they search as.
const latinLetters = {
  a: "ⱥ",
  ae: "æ",
  b: "ɓƀƃ",
  c: "ƈȼ",
  d: "đðɖɗƌ",
  e: "ɛɇ",
  f: "ƒ",
  g: "ɠɣǥ",
  h: "ħ",
  i: "ıɨɩ",
  j: "ȷɉ",
  k: "ƙĸ",
  l: "łƚ",
  n: "ɲƞ",
  ng: "ŋ",
  o: "øɔɵ",
  oe: "œ",
  ou: "ȣ",
  p: "ƥ",
  q: "ɋ",
  r: "ɍ",
  ss: "ß",
  t: "ŧƭʈⱦ",
  th: "þ",
  u: "ʉ",
  v: "ʋ",
  y: "ƴɏ",
  z: "ƶȥ",
};

const asciiByLetter = new Map(
  Object.entries(latinLetters).flatMap(([ascii, letters]) =>
    Array.from(letters, (letter) => [letter, ascii] as const),
  ),
);

const foldLatin = (text: string) =>
  text
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, (letter) => asciiByLetter.get(letter) ?? letter);

// ASCII, spaces, accents, dashes, quotes and the ʻokina need no spelling out.
const foldable =
  /^[\p{ASCII}\p{Zs}\u0300-\u036f\p{Pd}\p{Pi}\p{Pf}\u02bb\u02bc]*$/u;

/** Whether the text has characters only transliteration can spell in ASCII. */
export const needsTransliteration = (text: string) =>
  !foldable.test(foldLatin(text));

/** Loaded on demand because its tables are a quarter of the client bundle. */
export const loadTransliteration = () => import("transliteration");

export const searchKey = (
  text: string,
  transliterate: (text: string) => string = foldLatin,
) =>
  (needsTransliteration(text) ? transliterate(text) : foldLatin(text))
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
