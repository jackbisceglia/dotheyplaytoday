import { Subject } from "@dtpt/core/modules/subjects/schema";
import { all, numbered } from "@dtpt/core/modules/mma/__tests__/fixtures";
import { Effect, Schema } from "effect";
import { Html } from "effect/ui/html";
import { HtmlLocator, HtmlPlay } from "effect/ui/html/testing";
import { Locator, TestHost } from "effect/ui/testing";
import { expect, it } from "vitest";

import { SubjectPicker } from "../SubjectPicker.js";

const team = (
  id: string,
  display: string,
  league: Extract<
    Subject["details"],
    { readonly _tag: "sports_team" }
  >["league"],
) =>
  Schema.decodeSync(Subject)({
    id: `20000000-0000-4000-8000-0000000000${id}`,
    _tag: "sports_team",
    details: {
      _tag: "sports_team",
      league,
      display,
      location: display,
      name: display,
      abbreviation: id,
    },
  });

const fighter = (id: string, display: string, p4p: number | null) =>
  Schema.decodeSync(Subject)({
    id: `10000000-0000-4000-8000-0000000000${id}`,
    _tag: "mma_fighter",
    details: { _tag: "mma_fighter", league: { id: "ufc" }, display, p4p },
  });

const celtics = team("11", "Boston Celtics", {
  id: "nba",
  conferenceId: "east",
});
const duke = team("12", "Duke Blue Devils", {
  id: "ncaam",
  conferenceId: "acc",
  apRank: 1,
});
const miami = team("13", "Miami Hurricanes", {
  id: "ncaam",
  conferenceId: "acc",
  apRank: null,
});
const alabama = team("14", "Alabama Crimson Tide", {
  id: "ncaaf",
  conferenceId: "sec",
  apRank: 2,
});
const army = team("15", "Army Black Knights", {
  id: "ncaaf",
  conferenceId: "aac",
  apRank: null,
});
const ranked = fighter("16", "Ranked Fighter", 3);
const oliveira = fighter("17", "Charles Oliveira da Silva", null);
const accented = fighter("18", "João Silva", null);
const subjects = [
  celtics,
  duke,
  miami,
  alabama,
  army,
  all,
  numbered,
  ranked,
  oliveira,
  accented,
];

const PickerHarness = Html.component({
  name: "PickerHarness",
  props: SubjectPicker.props,
  model: Schema.Struct({}),
  message: SubjectPicker.events,
  events: SubjectPicker.events,
}).make({
  init: () => ({}),
  update: { Toggled: ($, event) => $.emit(event) },
  view: (h) =>
    SubjectPicker(h, {
      props: h.props,
      onEmit: { Toggled: (event) => event },
    }),
});

const tab = (name: string) => HtmlLocator.role("tab", { name });
const button = (name: string) => HtmlLocator.role("button", { name });
const groups = HtmlLocator.label("Teams");
const fighterSearch = HtmlLocator.label("Fighters");

it("switches league tabs and keeps EPL focusable with a Coming Soon tooltip", () =>
  Effect.runPromise(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(PickerHarness, {
        subjects,
        selected: [],
      });
      yield* play
        .expect(tab("NBA"))
        .toHaveAttributes({ "aria-selected": "true" });
      yield* play
        .expect(Locator.className("team-name"))
        .toHaveText("Boston Celtics");

      const epl = button("EPL");
      yield* play
        .expect(epl)
        .toHaveAttributes({ "aria-disabled": "true", type: "button" });
      expect(play.root.get(epl).attrs).not.toHaveProperty("disabled");
      yield* play.focus(epl);
      yield* play.expect(epl).toBeFocused();
      const tooltip = HtmlLocator.role("tooltip");
      yield* play.expect(tooltip).toHaveText("Coming soon");
      yield* play.expect(tooltip).toHaveAttributes({ "data-open": "" });

      yield* play.click(tab("NCAAM"));
      yield* play
        .expect(tab("NBA"))
        .toHaveAttributes({ "aria-selected": "false" });
      yield* play
        .expect(tab("NCAAM"))
        .toHaveAttributes({ "aria-selected": "true" });
      yield* play
        .expect(Locator.className("team-name"))
        .toHaveText("Duke Blue Devils");
    }).pipe(Effect.scoped, Effect.provide(TestHost.layer())),
  ));

it("browses Top 25 and conferences and resets the group when switching college leagues", () =>
  Effect.runPromise(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(PickerHarness, {
        subjects: [duke, miami, alabama, army],
        selected: [],
      });
      yield* play.expect(Locator.className("team-rank")).toHaveText("Rank 1");
      yield* play.expect(groups).toHaveValue("top-25");

      yield* play.change(groups, "acc");
      yield* play.expect(groups).toHaveValue("acc");
      yield* play
        .expect(Locator.attr("aria-live", "polite"))
        .toHaveText("2 teams");
      expect(play.root.query(Locator.className("team-rank"))).toBeUndefined();
      expect(play.root.query(Locator.text("Miami Hurricanes"))).toBeDefined();

      yield* play.click(tab("NCAAF"));
      yield* play
        .expect(Locator.className("team-name"))
        .toHaveText("Alabama Crimson Tide");
      yield* play.change(groups, "aac");
      yield* play
        .expect(Locator.className("team-name"))
        .toHaveText("Army Black Knights");
      yield* play.click(tab("NCAAM"));
      yield* play
        .expect(Locator.className("team-name"))
        .toHaveText("Duke Blue Devils");
      yield* play.expect(Locator.className("team-rank")).toHaveText("Rank 1");
    }).pipe(Effect.scoped, Effect.provide(TestHost.layer())),
  ));

it("renders UFC coverage and matches accented fighter names using ASCII input", () =>
  Effect.runPromise(
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(PickerHarness, {
        subjects,
        selected: [],
      });
      yield* play.click(tab("UFC"));
      const ppvs = button("PPVs: numbered UFC events");
      const allCards = button(
        "All UFC cards: numbered events and Fight Nights",
      );
      yield* play.click(ppvs);
      play.root.setProps({ subjects, selected: [numbered.id] });
      yield* play.expect(ppvs).toHaveAttributes({ "aria-pressed": "true" });
      yield* play.click(allCards);
      play.root.setProps({ subjects, selected: [all.id] });
      yield* play.expect(allCards).toHaveAttributes({ "aria-pressed": "true" });
      yield* play.expect(ppvs).toHaveAttributes({ "aria-pressed": "false" });
      expect(play.root.emitted.map((event) => event.subject.id)).toEqual([
        numbered.id,
        all.id,
      ]);

      yield* play
        .expect(HtmlLocator.role("group", { name: "Men's P4P top 15" }))
        .toHaveText("P4P rank 3Ranked Fighter+");
      yield* play.type(fighterSearch, "joao silva");
      yield* play
        .expect(HtmlLocator.role("group", { name: "Matching fighters" }))
        .toHaveText("João Silva+");
      expect(
        play.root.query(Locator.className("ufc-fighter-rank")),
      ).toBeUndefined();
      yield* play.type(fighterSearch, "nothing matches");
      yield* play
        .expect(Locator.className("ufc-empty"))
        .toHaveText("No matching fighters.");
      yield* play.click(tab("NBA"));
      yield* play.click(tab("UFC"));
      yield* play.expect(fighterSearch).toHaveValue("");
    }).pipe(Effect.scoped, Effect.provide(TestHost.layer())),
  ));
