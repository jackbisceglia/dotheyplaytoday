import type { EmailTheme } from "./index.js";

/** Names the banner folder and the artwork in `web/scripts/email-headlines.ts`. */
export type EmailThemeId = "christmas" | "winter";

/** The first match wins, so narrower themes go first. */
export const emailThemes: readonly EmailTheme[] = [
  {
    id: "christmas",
    on: (day) => day.endsWith("-12-25"),
    backing: "#a5182b",
  },
  {
    id: "winter",
    on: (day) => day.includes("-12-") || day.endsWith("-01-01"),
  },
];
