import type { EmailTheme } from "./index.js";

/** Names the banner folder and the artwork in `web/scripts/email-headlines.ts`. */
export type EmailThemeId = "winter";

/** The first match wins, so narrower themes go first. */
export const emailThemes: readonly EmailTheme[] = [
  {
    id: "winter",
    on: (day) => day.includes("-12-") || day.endsWith("-01-01"),
  },
];
