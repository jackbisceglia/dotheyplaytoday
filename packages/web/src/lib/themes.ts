// Site-wide themes for events. Each active theme is listed in `data-themes` on
// <html> at render time, and global.css keys its art off that list.

export type Theme = { readonly check: () => boolean };

const today = () => new Date();

export const themes = {
  winter: { check: () => today().getMonth() === 11 },
  christmas: {
    check: () => today().getMonth() === 11 && today().getDate() === 25,
  },
} satisfies Record<string, Theme>;

export const activeThemes = () =>
  Object.entries(themes)
    .filter(([, theme]) => theme.check())
    .map(([name]) => name);
