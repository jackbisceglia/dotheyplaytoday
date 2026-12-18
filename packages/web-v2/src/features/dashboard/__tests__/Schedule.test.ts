import { all, numbered } from "@dtpt/core/modules/mma/__tests__/fixtures";
import { Subject } from "@dtpt/core/modules/subjects/schema";
import { Effect, Schema } from "effect";
import { HtmlPlay } from "effect/ui/html/testing";
import { Locator, TestHost } from "effect/ui/testing";
import { afterEach, expect, it, vi } from "vitest";

import { isSportsSubject } from "../../../lib/catalog/sports/index.js";
import { Schedule } from "../Schedule.js";
import type { ScheduleRow } from "../rows.js";

function team(id: string, display: string, abbreviation: string) {
  const subject = Schema.decodeSync(Subject)({
    id,
    _tag: "sports_team",
    details: {
      _tag: "sports_team",
      league: { id: "nba", conferenceId: "east" },
      display,
      location: display,
      name: display,
      abbreviation,
    },
  });
  if (!isSportsSubject(subject)) throw new Error("Expected a sports team");
  return subject;
}
const boston = team("20000000-0000-4000-8000-000000000001", "Boston", "BOS");
const chicago = team("20000000-0000-4000-8000-000000000002", "Chicago", "CHI");
const game: ScheduleRow = {
  _tag: "sports_game",
  eventId: "game",
  day: { date: "2026-12-05", name: "Today", label: "Dec 5" },
  startsAt: "2026-12-05T20:00:00Z",
  time: "3:00 PM",
  label: undefined,
  title: "Boston",
  subjects: [boston, chicago],
  opponentTeam: chicago,
  opponent: "Chicago",
  matchup: "@",
};
const card: ScheduleRow = {
  _tag: "mma_card",
  eventId: "card",
  day: game.day,
  startsAt: game.startsAt,
  time: "3:00 PM",
  label: "UFC 333",
  title: "Fighter A vs Fighter B",
  subjects: [numbered],
  headliners: [
    { name: "Fighter A", followed: true },
    { name: "Fighter B", followed: false },
  ],
  sections: [
    {
      name: "Main card",
      time: "4:00 PM",
      fights: [{ id: "fight", fighters: ["Fighter A"] }],
    },
  ],
};
const props = {
  rows: [
    game,
    card,
    {
      ...card,
      eventId: "unknown",
      day: { date: "2026-12-06", name: "Tomorrow", label: "Dec 6" },
      sections: [],
    },
  ],
  previewId: undefined,
  pinnedSubject: undefined,
};
const group = Locator.className("dashboard-schedule-group");
const row = Locator.className("dashboard-schedule-row");
const schedule = Locator.className("dashboard-schedule");
const empty = Locator.className("dashboard-schedule-empty");
const focused = Locator.attr("data-focused", "true");

afterEach(() => {
  vi.unstubAllGlobals();
});

it("groups days and renders followed teams and expandable UFC lineups", () =>
  Effect.runPromise(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(Schedule, props);
      expect(play.root.all(group)).toHaveLength(2);
      expect(play.root.all(Locator.tag("details"))).toHaveLength(2);
      expect(play.root.all(Locator.tag("summary"))).toHaveLength(2);
      expect(play.root.text()).toContain("🍀Boston @ 🐂 Chicago");
      expect(
        play.root.all(
          Locator.and(Locator.tag("strong"), Locator.text("Chicago")),
        ),
      ).toHaveLength(1);
      yield* play
        .expect(Locator.className("ufc-card-fights"))
        .toHaveText("Fighter A vs TBD");
      yield* play
        .expect(Locator.className("ufc-card-empty"))
        .toHaveText("Fight lineup to be announced.");
    }).pipe(Effect.scoped, Effect.provide(TestHost.layer())),
  ));

it("previews matching rows and days and explains an empty pin", () =>
  Effect.runPromise(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(Schedule, {
        ...props,
        previewId: chicago.id,
      });
      yield* play.expect(schedule).toHaveAttribute("data-focus", "preview");
      expect(play.root.all(Locator.and(group, focused))).toHaveLength(1);
      expect(play.root.all(Locator.and(row, focused))).toHaveLength(1);
      play.root.setProps({
        ...props,
        previewId: chicago.id,
        pinnedSubject: all,
      });
      yield* play.expect(schedule).toHaveAttribute("data-focus", "pin");
      yield* play
        .expect(empty)
        .toHaveText(`No ${all.details.display} events in the next 14 days.`);
      expect(play.root.all(Locator.and(row, focused))).toHaveLength(0);
      play.root.setProps({ ...props, rows: [] });
      yield* play.expect(empty).toHaveText("No events in the next 14 days.");
    }).pipe(Effect.scoped, Effect.provide(TestHost.layer())),
  ));

it.each([false, true])(
  "animates the committed pin change unless motion is reduced (%s)",
  (reduced) =>
    Effect.runPromise(
      Effect.gen(function* () {
        const play = yield* HtmlPlay.make(Schedule, props);
        const section = play.root.get(schedule);
        const animate = vi.fn(() => ({ cancel: vi.fn() }));
        const mover = {
          animate,
          getBoundingClientRect: () => ({
            top: section.attrs?.["data-focus"] === "pin" ? 25 : 90,
            height: 20,
          }),
        };
        Object.assign(section, { querySelectorAll: () => [mover] });
        vi.stubGlobal("window", {
          innerHeight: 800,
          matchMedia: () => ({ matches: reduced }),
          getComputedStyle: () => ({ position: "static" }),
        });
        play.root.setProps({ ...props, pinnedSubject: boston });
        yield* play.expect(schedule).toHaveAttribute("data-focus", "pin");
        if (reduced) expect(animate).not.toHaveBeenCalled();
        else
          expect(animate).toHaveBeenCalledWith(
            [{ transform: "translateY(65px)" }, { transform: "none" }],
            { duration: 240, easing: "cubic-bezier(0.23, 1, 0.32, 1)" },
          );
      }).pipe(Effect.scoped, Effect.provide(TestHost.layer())),
    ),
);
