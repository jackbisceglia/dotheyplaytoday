import { getSeparatorByLeague } from "@dtpt/core/modules/events/variants/sport";
import type { EventsResponse } from "@dtpt/core/contracts/events";
import {
  isEventWithParticipants,
  type EventWithParticipants,
} from "@dtpt/core/modules/events/joined";
import type { Subject } from "@dtpt/core/modules/subjects/schema";
import { SubscriptionTiming } from "@dtpt/core/modules/subscriptions/time";
import { mmaFights } from "@dtpt/core/modules/mma/fights";
import type { MmaEvent } from "@dtpt/core/modules/events/variants/mma.schema";
import { Array, DateTime, Match } from "effect";

import {
  getTeams,
  isSportsSubject,
  type SportsSubject,
} from "../catalog/sports/index.js";

export type ScheduleRow = {
  readonly eventId: string;
  readonly startsAt: string;
  readonly day: ScheduleDay;
  readonly time: string;
  readonly title: string;
  // Context above the headline, such as a card's event name.
  readonly label: string | undefined;
  readonly subjects: Array.NonEmptyReadonlyArray<Subject>;
} & (
  | {
      readonly _tag: "sports_game";
      readonly opponent: string;
      readonly opponentTeam: SportsSubject | undefined;
      readonly matchup: ReturnType<typeof getSeparatorByLeague>;
    }
  | {
      readonly _tag: "mma_card";
      readonly headliners: readonly Fighter[];
      readonly sections: readonly {
        readonly name: "Main card" | "Prelims";
        readonly time: string;
        readonly fights: readonly {
          readonly id: string;
          readonly fighters: readonly string[];
        }[];
      }[];
    }
);

// "Today", "Tomorrow", or the weekday, beside its local date.
export type ScheduleDay = {
  readonly date: string;
  readonly name: string;
  readonly label: string;
};

// A Monday-to-Sunday page of the schedule, bounded by local dates.
export type ScheduleWeek = {
  readonly start: string;
  readonly end: string;
  // "This week", "Next week", or a later week's range.
  readonly name: string;
  // "Dec 14 – 20", or "Dec 28 – Jan 3" across months.
  readonly range: string;
};

type Fighter = { readonly name: string; readonly followed: boolean };

const normalizeName = (value: string) => value.trim().toLowerCase();

// Card titles name fighters by surname: "Volkanovski" names Alexander Volkanovski.
const matchesName = (fullName: string, name: string) =>
  ` ${normalizeName(fullName)}`.endsWith(` ${normalizeName(name)}`);

const followedFighters = (subjects: readonly Subject[]) =>
  subjects.flatMap((subject) =>
    subject._tag === "mma_fighter"
      ? [normalizeName(subject.details.display)]
      : [],
  );

type Fights = ReturnType<typeof mmaFights>;

// A card title's surnames stand for its main event's fighters, so a followed
// undercard namesake never matches a headliner. The main event is the bout
// matching the most of them, first in billing order, so one whose opponent
// withdrew still counts.
const titleFighters = (names: readonly string[], fights: Fights) => {
  const matched = (fight: Fights[number]) =>
    names.filter((name) =>
      fight.fighters.some((fighter) => matchesName(fighter.title, name)),
    ).length;
  const mainEvent = fights.reduce<Fights[number] | undefined>(
    (best, fight) =>
      matched(fight) > (best ? matched(best) : 0) ? fight : best,
    undefined,
  );
  return names.map(
    (name) =>
      mainEvent?.fighters.find((fighter) => matchesName(fighter.title, name))
        ?.title,
  );
};

// "UFC 333: Volkanovski vs Evloev" labels the row "UFC 333" and headlines the
// matchup; the badge already says UFC, so Fight Nights drop it.
const cardHeading = (
  card: MmaEvent,
  fights: Fights,
  followed: readonly string[],
) => {
  const [event, matchup] = card.title.split(/:\s*(.*)/s);
  if (!event || !matchup) {
    return { title: card.title, label: undefined, headliners: [] };
  }

  const names = matchup.split(/\s+vs\.?\s+/i);
  const titles = titleFighters(names, fights);
  return {
    title: matchup,
    label: card.category === "fight_night" ? "Fight Night" : event.trim(),
    headliners: names.map((name, index) => {
      const title = titles[index];
      return {
        name,
        followed:
          title !== undefined && followed.includes(normalizeName(title)),
      };
    }),
  };
};

const suffixes = new Set(["jr", "jr.", "sr", "sr.", "ii", "iii", "iv"]);
const particles = new Set([
  "da",
  "de",
  "del",
  "della",
  "di",
  "dos",
  "van",
  "von",
]);

// Lineups list surnames, keeping "Jr." and "Della"-style particles attached.
// Family-name-first names come out wrong until the catalog carries surnames.
const surname = (name: string) => {
  const words = name.trim().split(/\s+/);
  const word = (index: number) => words[index]?.toLowerCase() ?? "";
  let start = words.length - 1;
  if (start > 0 && suffixes.has(word(start))) start -= 1;
  while (start > 1 && particles.has(word(start - 1))) start -= 1;
  return words.slice(start).join(" ");
};

const placements = [
  ["main", "Main card"],
  ["prelims", "Prelims"],
] as const;

// Billing order: the main card, then the prelims, each from its own start.
// The main event keeps the title's corner order; other fights stay alphabetical.
const cardSections = (
  card: MmaEvent,
  fights: Fights,
  headliners: readonly Fighter[],
  timeFormat: Intl.DateTimeFormat,
) => {
  const billed = titleFighters(
    headliners.map(({ name }) => name),
    fights,
  );
  const billing = (title: string) => {
    const index = billed.indexOf(title);
    return index === -1 ? billed.length : index;
  };
  return placements.flatMap(([placement, name]) => {
    const placed = fights.filter((fight) => fight.placement === placement);
    if (placed.length === 0) return [];

    return [
      {
        name,
        time: timeFormat.format(DateTime.toDateUtc(card.timings[placement])),
        fights: placed.map((fight) => ({
          id: fight.id,
          fighters: fight.fighters
            .toSorted((a, b) => billing(a.title) - billing(b.title))
            .map((fighter) => surname(fighter.title)),
        })),
      },
    ];
  });
};

const eventKey = (event: EventWithParticipants) =>
  Match.value(event.details).pipe(
    Match.tag("mma_card", () => event.id),
    Match.tag("sports_game", (game) => {
      const participants = [
        ...new Set(
          event.participants.map((participant) =>
            normalizeName(participant.details.title),
          ),
        ),
      ].sort();

      return participants.length >= 2
        ? JSON.stringify([
            game.leagueId,
            DateTime.formatIso(event.startsAt),
            participants,
          ])
        : event.id;
    }),
    Match.exhaustive,
  );

export function scheduleRows(
  schedule: EventsResponse,
  timezone: DateTime.TimeZone.Named,
  catalog: readonly Subject[],
  now: DateTime.Utc = DateTime.nowUnsafe(),
): readonly ScheduleRow[] {
  const todayDate = SubscriptionTiming.formatLocalDate(now, timezone);
  const tomorrowDate = DateTime.formatIsoDate(
    DateTime.add(DateTime.makeUnsafe(todayDate), { days: 1 }),
  );
  const zoneName = DateTime.zoneToString(timezone);
  const weekdayFormat = new Intl.DateTimeFormat("en-US", {
    timeZone: zoneName,
    weekday: "long",
  });
  const dateFormat = new Intl.DateTimeFormat("en-US", {
    timeZone: zoneName,
    month: "short",
    day: "numeric",
  });
  const timeFormat = new Intl.DateTimeFormat("en-US", {
    timeZone: zoneName,
    hour: "numeric",
    minute: "2-digit",
  });
  const teams = getTeams(catalog);
  const matches = schedule.flatMap(({ subject, events }) =>
    events
      .filter((event) => event.availability === "active")
      .map((event) => ({ subject, event })),
  );
  const groups = Array.groupBy(matches, ({ event }) => eventKey(event));

  return Object.values(groups)
    .flatMap((matches): ScheduleRow[] => {
      const { event, subject } = matches[0];
      const subjects = Array.dedupeWith(
        Array.map(matches, (match) => match.subject),
        (a, b) => a.id === b.id,
      );
      const startsAt = DateTime.formatIso(event.startsAt);
      const date = new Date(startsAt);
      const localDate = SubscriptionTiming.formatLocalDate(
        event.startsAt,
        timezone,
      );
      const common = {
        eventId: event.id,
        startsAt,
        day: {
          date: localDate,
          name:
            localDate === todayDate
              ? "Today"
              : localDate === tomorrowDate
                ? "Tomorrow"
                : weekdayFormat.format(date),
          label: dateFormat.format(date),
        },
        time: timeFormat.format(date),
        subjects,
      };

      return Match.value(event).pipe(
        Match.when(
          isEventWithParticipants("mma_card"),
          (card): ScheduleRow[] => {
            const fights = mmaFights(
              card.participants.map((participant) => participant.details),
            );
            const heading = cardHeading(
              card.details,
              fights,
              followedFighters(subjects),
            );
            return [
              {
                ...common,
                _tag: "mma_card",
                ...heading,
                sections: cardSections(
                  card.details,
                  fights,
                  heading.headliners,
                  timeFormat,
                ),
              },
            ];
          },
        ),
        Match.when(
          isEventWithParticipants("sports_game"),
          (game): ScheduleRow[] => {
            if (!isSportsSubject(subject)) return [];

            const participants = game.participants.map(
              (participant) => participant.details,
            );
            const participantName = (title: string) =>
              teams.find(
                (team) =>
                  team.details.league.id === game.details.leagueId &&
                  normalizeName(team.details.display) === normalizeName(title),
              )?.details.name ?? title.trim();
            const own = participants.find(
              (participant) =>
                normalizeName(participant.title) ===
                normalizeName(subject.details.display),
            );
            const leading =
              own ??
              participants.find((participant) => participant.role === "away") ??
              participants.find((participant) => participant.role === "home");
            const opponent =
              leading &&
              participants.find(
                (participant) => participant.role !== leading.role,
              );
            const opponentTeam = getTeams(subjects).find(
              (team) =>
                opponent &&
                normalizeName(team.details.display) ===
                  normalizeName(opponent.title),
            );

            return [
              {
                ...common,
                _tag: "sports_game",
                label: game.details.event,
                title:
                  own || !leading
                    ? subject.details.name
                    : participantName(leading.title),
                opponent: opponent ? participantName(opponent.title) : "",
                opponentTeam,
                matchup: getSeparatorByLeague(
                  game.details.leagueId,
                  leading?.role,
                ),
              },
            ];
          },
        ),
        Match.orElse(() => []),
      );
    })
    .sort(
      (a, b) =>
        a.startsAt.localeCompare(b.startsAt) ||
        a.eventId.localeCompare(b.eventId),
    );
}

// `Events.listForUser` reads today and the next thirteen local days.
const scheduleDays = 14;

const formatMonthDay = (date: DateTime.Utc) =>
  DateTime.formatUtc(date, { locale: "en-US", month: "short", day: "numeric" });

const formatRange = (start: DateTime.Utc, end: DateTime.Utc) => {
  // The end drops its month when it shares the start's.
  const until = Match.value(DateTime.getPartUtc(end, "month")).pipe(
    Match.when(DateTime.getPartUtc(start, "month"), () =>
      DateTime.getPartUtc(end, "day").toString(),
    ),
    Match.orElse(() => formatMonthDay(end)),
  );
  return `${formatMonthDay(start)} – ${until}`;
};

// Every week the schedule reaches, from today's through the one holding its
// last day.
export function scheduleWeeks(
  timezone: DateTime.TimeZone.Named,
  now: DateTime.Utc = DateTime.nowUnsafe(),
): Array.NonEmptyReadonlyArray<ScheduleWeek> {
  const today = DateTime.makeUnsafe(
    SubscriptionTiming.formatLocalDate(now, timezone),
  );
  const monday = DateTime.startOf(today, "week", { weekStartsOn: 1 });
  const daysIntoWeek = (DateTime.getPartUtc(today, "weekDay") + 6) % 7;

  return Array.makeBy(Math.ceil((daysIntoWeek + scheduleDays) / 7), (index) => {
    const start = DateTime.add(monday, { weeks: index });
    const end = DateTime.add(start, { days: 6 });
    const range = formatRange(start, end);

    return {
      start: DateTime.formatIsoDate(start),
      end: DateTime.formatIsoDate(end),
      name: Match.value(index).pipe(
        Match.when(0, () => "This week"),
        Match.when(1, () => "Next week"),
        Match.orElse(() => range),
      ),
      range,
    };
  });
}
