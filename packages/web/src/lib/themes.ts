import { DateTime } from "effect";

// Site-wide themes for events. Each active theme is listed in `data-themes` on
// <html> at render time, and global.css keys its art off that list.

export type Theme = { readonly check: () => boolean };

const today = () => DateTime.toPartsUtc(DateTime.nowUnsafe());

export const themes = {
  winter: { check: () => today().month === 12 },
  christmas: {
    check: () => {
      const { month, day } = today();
      return month === 12 && day === 25;
    },
  },
} satisfies Record<string, Theme>;

export const activeThemes = () =>
  Object.entries(themes)
    .filter(([, theme]) => theme.check())
    .map(([name]) => name);
