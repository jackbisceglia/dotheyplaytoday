import { Subject } from "@dtpt/core/modules/subjects/schema";
import { Array, Effect, Option, Schema, Stream } from "effect";
import { Command, Renderer, Subscription, UiSchema } from "effect/ui";
import { Html } from "effect/ui/html";

import { getSubjectLogo } from "../../lib/catalog/index.js";
import { isSportsSubject } from "../../lib/catalog/sports/index.js";
import type { ScheduleDay, ScheduleRow } from "./rows.js";

const common = {
  eventId: Schema.String,
  startsAt: Schema.String,
  day: Schema.Struct({
    date: Schema.String,
    name: Schema.String,
    label: Schema.String,
  }),
  time: Schema.String,
  title: Schema.String,
  label: Schema.UndefinedOr(Schema.String),
  subjects: Schema.NonEmptyArray(Subject),
};
const Row = Schema.Union([
  Schema.TaggedStruct("sports_game", {
    ...common,
    opponent: Schema.String,
    opponentTeam: Schema.UndefinedOr(
      Subject.pipe(Schema.refine(isSportsSubject)),
    ),
    matchup: Schema.Literals(["@", "vs"]),
  }),
  Schema.TaggedStruct("mma_card", {
    ...common,
    headliners: Schema.Array(
      Schema.Struct({ name: Schema.String, followed: Schema.Boolean }),
    ),
    sections: Schema.Array(
      Schema.Struct({
        name: Schema.Literals(["Main card", "Prelims"]),
        time: Schema.String,
        fights: Schema.Array(
          Schema.Struct({
            id: Schema.String,
            fighters: Schema.Array(Schema.String),
          }),
        ),
      }),
    ),
  }),
]);

export const ScheduleRows = Schema.Array(Row);

const Message = UiSchema.TaggedEnum({ PinChanged: {}, Captured: {} });
const sectionRef = Html.ref("schedule", "section");
const pinChanged = Subscription.make(
  "schedule/pin",
  Stream.make(Message.PinChanged()),
);
const slide = { duration: 240, easing: "cubic-bezier(0.23, 1, 0.32, 1)" };
type Spot = { readonly top: number; readonly inFlow: boolean };

// Layout snapshots and live animations belong to one mounted section.
const snapshots = new WeakMap<HTMLElement, Map<Element, Spot>>();
const animations = new WeakMap<HTMLElement, Animation[]>();
const movers = (section: HTMLElement) =>
  section.querySelectorAll(".dashboard-schedule-day, .dashboard-schedule-row");
const canAnimate = (section: HTMLElement) =>
  Reflect.has(section, "querySelectorAll") &&
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const sectionElement = Renderer.Refs.use((refs) => refs.lookup(sectionRef));
const capture = Command.make("Schedule.capture", {}, () =>
  sectionElement.pipe(
    Effect.map((result) => {
      if (Option.isSome(result)) {
        const section = result.value;
        snapshots.delete(section);
        if (canAnimate(section)) {
          const before = new Map<Element, Spot>();
          for (const el of movers(section)) {
            if (typeof el.animate !== "function") continue;
            before.set(el, {
              top: el.getBoundingClientRect().top,
              inFlow: window.getComputedStyle(el).position !== "absolute",
            });
          }
          snapshots.set(section, before);
        }
      }
      return Message.Captured();
    }),
  ),
);

const animate = Command.make("Schedule.animate", {}, () =>
  sectionElement.pipe(
    Effect.map((result) => {
      if (Option.isNone(result)) return;
      const section = result.value;
      const before = snapshots.get(section);
      snapshots.delete(section);
      animations.get(section)?.forEach((animation) => {
        animation.cancel();
      });
      animations.delete(section);
      if (!before || !canAnimate(section)) return;
      const moved = [...movers(section)].flatMap((el) => {
        const was = before.get(el);
        if (!was) return [];
        const rect = el.getBoundingClientRect();
        const leaving = window.getComputedStyle(el).position === "absolute";
        const offset = was.top - rect.top;
        const visible = (top: number) =>
          top < window.innerHeight && top + rect.height > 0;
        return (was.inFlow || !leaving) &&
          Math.abs(offset) >= 1 &&
          (visible(was.top) || visible(rect.top))
          ? [{ el, start: `translateY(${String(offset)}px)`, leaving }]
          : [];
      });
      animations.set(
        section,
        moved.map(({ el, start, leaving }) =>
          el.animate(
            [{ transform: start }, { transform: leaving ? start : "none" }],
            slide,
          ),
        ),
      );
    }),
  ),
);

function dayHeading<Msg>(h: Html.H<Msg>, day: ScheduleDay) {
  return h.h3
    .class("dashboard-schedule-day")
    .children(
      day.name,
      " ",
      h.time
        .class("dashboard-schedule-date")
        .attr("datetime", day.date)
        .children(day.label),
    );
}

function headline<Msg>(h: Html.H<Msg>, row: ScheduleRow) {
  if (row._tag === "mma_card") {
    return row.headliners.length === 0
      ? row.title
      : row.headliners.flatMap((fighter, index) => [
          ...(index > 0 ? [" ", h.span("vs"), " "] : []),
          fighter.followed ? h.strong(fighter.name) : fighter.name,
        ]);
  }
  return [
    h.strong(row.title),
    ...(row.opponent
      ? [
          " ",
          h.span(row.matchup),
          " ",
          ...(row.opponentTeam
            ? [
                h.span
                  .attr("aria-hidden", "true")
                  .children(getSubjectLogo(row.opponentTeam.details)),
                " ",
                h.strong(row.opponent),
              ]
            : [h.span(row.opponent)]),
        ]
      : []),
  ];
}

function rowView<Msg>(h: Html.H<Msg>, row: ScheduleRow) {
  const details = row.subjects[0].details;
  const line = [
    h.time
      .class("dashboard-schedule-time")
      .attr("datetime", row.startsAt)
      .children(row.time),
    h.span
      .class("dashboard-schedule-glyph")
      .attr("aria-hidden", "true")
      .children(getSubjectLogo(details)),
    h.div
      .class("dashboard-schedule-matchup")
      .children(
        row.label &&
          h.span.class("dashboard-schedule-label").children(row.label),
        headline(h, row),
      ),
    h.span
      .class("dashboard-schedule-league")
      .children(details.league.id.toUpperCase()),
  ];
  if (row._tag === "sports_game")
    return h.div.class("dashboard-schedule-line").children(line);
  return h.details.class("ufc-card-details").children(
    h.summary.class("dashboard-schedule-line ufc-card-summary").children(line),
    row.sections.length === 0
      ? h.p.class("ufc-card-empty").children("Fight lineup to be announced.")
      : h.div.class("ufc-card-content").children(
          row.sections.map((section) =>
            h.section
              .key(section.name)
              .class("ufc-card-section")
              .attr("aria-label", section.name)
              .children(
                h.span.class("ufc-card-time").children(section.time),
                h.span
                  .class("ufc-card-placement")
                  .attr("aria-hidden", "true")
                  .children(section.name),
                h.ol
                  .class("ufc-card-fights")
                  .children(
                    section.fights.map((fight) =>
                      h.li
                        .key(fight.id)
                        .children(
                          fight.fighters.join(" vs "),
                          fight.fighters.length === 1 && " vs TBD",
                        ),
                    ),
                  ),
              ),
          ),
        ),
  );
}

export const Schedule = Html.component({
  name: "Schedule",
  props: Schema.Struct({
    rows: ScheduleRows,
    previewId: Schema.UndefinedOr(Schema.String),
    pinnedSubject: Schema.UndefinedOr(Subject),
  }),
  model: Schema.Struct({ displayedPinnedSubject: Schema.UndefinedOr(Subject) }),
  message: Message,
  restore: false,
}).make({
  init: ({ props }) => ({ displayedPinnedSubject: props.pinnedSubject }),
  subscriptions: ({ model, props }) => [
    model.displayedPinnedSubject?.id !== props.pinnedSubject?.id && pinChanged,
  ],
  update: {
    PinChanged: ($) => $.run(capture.make()),
    Captured: ($) =>
      $.evolve({ displayedPinnedSubject: $.props.pinnedSubject }).run(
        animate.make().pipe(Command.asNoop),
      ),
  },
  view: (h, model) => {
    const { rows, previewId, pinnedSubject } = h.props;
    const pinned =
      pinnedSubject?.id === model.displayedPinnedSubject?.id
        ? pinnedSubject
        : model.displayedPinnedSubject;
    const focusId = pinned?.id ?? previewId;
    const focused = (row: ScheduleRow) =>
      row.subjects.some(({ id }) => id === focusId);
    const days = Array.groupBy(
      rows.map((row, index) => ({ row, index })),
      ({ row }) => row.day.date,
    );
    return h.section
      .ref(sectionRef)
      .class("dashboard-schedule")
      .attrs({
        "aria-labelledby": "schedule-heading",
        "data-focus": pinned ? "pin" : previewId ? "preview" : undefined,
      })
      .children(
        h.h2
          .id("schedule-heading")
          .class("visually-hidden")
          .children("Coming Up"),
        Object.entries(days).map(([date, items]) =>
          h.div
            .key(date)
            .class("dashboard-schedule-group")
            .attr(
              "data-focused",
              items.some(({ row }) => focused(row)) ? "true" : undefined,
            )
            .children(
              dayHeading(h, items[0].row.day),
              h.ol.class("dashboard-schedule-list").children(
                items.map(({ row, index }) =>
                  h.li
                    .key(row.eventId)
                    .class("dashboard-schedule-row")
                    .attrs({
                      style: `--row-index: ${String(index)}`,
                      "data-focused": focused(row) ? "true" : undefined,
                    })
                    .children(rowView(h, row)),
                ),
              ),
            ),
        ),
        (rows.length === 0 || (pinned !== undefined && !rows.some(focused))) &&
          h.p
            .class("dashboard-schedule-empty")
            .children(
              pinned
                ? `No ${pinned.details.display} events in the next 14 days.`
                : "No events in the next 14 days.",
            ),
      );
  },
});
