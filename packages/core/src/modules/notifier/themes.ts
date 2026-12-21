import { DateTime } from "effect";

import type { Lines } from "../email/headline.js";
import type { SubjectDetails } from "../subjects/schema.js";

export type DailyCopy = {
  /** The email's subject line. */
  readonly subject: string;
  /** The headline on the banner. */
  readonly lines: Lines;
};

/** Names the banner folder and the artwork in `web/scripts/email-headlines.ts`. */
export type EmailThemeId = "winter";

/** A takeover of the daily email. Whatever it leaves out stays as usual. */
export type EmailTheme = {
  readonly id: EmailThemeId;
  /** Whether it runs on this ISO date, local to the recipient. */
  readonly on: (day: string) => boolean;
  /** Limits it to some subjects, such as one league's teams. */
  readonly appliesTo?: (subject: SubjectDetails) => boolean;
  readonly copy?: (subject: SubjectDetails) => Partial<DailyCopy>;
};

/** The first match wins, so narrower themes go first. */
export const emailThemes: readonly EmailTheme[] = [
  {
    id: "winter",
    on: (day) => {
      const monthDay = day.slice(5);

      return monthDay.startsWith("12-") || monthDay === "01-01";
    },
  },
];

const applies = (theme: EmailTheme, subject: SubjectDetails) =>
  theme.appliesTo?.(subject) ?? true;

export const themeOn = (
  local: DateTime.Zoned,
  subject: SubjectDetails,
  themes = emailThemes,
) => {
  const day = DateTime.formatIsoDate(local);

  return themes.find((theme) => theme.on(day) && applies(theme, subject));
};

const usualCopy = (subject: SubjectDetails): DailyCopy => {
  switch (subject._tag) {
    case "sports_team":
      return {
        subject: `${subject.name} play today`,
        lines: [subject.name, "play today."],
      };
    case "mma_fighter":
      return {
        subject: `${subject.display} fights today`,
        lines: ["UFC is on", "today."],
      };
    case "mma_tracking":
      return { subject: "UFC is on today", lines: ["UFC is on", "today."] };
  }
};

export const dailyCopy = (
  subject: SubjectDetails,
  theme?: EmailTheme,
): DailyCopy => ({ ...usualCopy(subject), ...theme?.copy?.(subject) });

/** Team names repeat across leagues, and each team's tile carries its emoji. */
export const headlineVariant = (subject: SubjectDetails) =>
  subject._tag === "sports_team"
    ? `${subject.league.id}-${subject.abbreviation}`
    : undefined;

/** Every banner a subject's daily email can carry, for `assets:generate`. */
export const dailyHeadlines = (subject: SubjectDetails, themes = emailThemes) =>
  [undefined, ...themes.filter((theme) => applies(theme, subject))].map(
    (theme) => ({
      lines: dailyCopy(subject, theme).lines,
      variant: headlineVariant(subject),
      theme: theme?.id,
    }),
  );
