import {
  EventsBlockWeeks,
  type EventsResponse,
} from "@dtpt/core/contracts/events";
import type { Subject } from "@dtpt/core/modules/subjects/schema";
import { revalidate } from "@solidjs/router";
import { Array, Match } from "effect";
import {
  createEffect,
  createMemo,
  createOptimistic,
  createSignal,
  Errored,
  For,
  Loading,
  Show,
  untrack,
} from "solid-js";

import { getSubjectLogo } from "../catalog/index.js";
import { getEvents } from "./events.js";
import type { ScheduleDay, ScheduleRow, ScheduleWeek } from "./schedule.js";

// A previewed team fades everyone else's games; a pinned team collapses them,
// so its own slide up together.
//
// The collapse is a FLIP: a pin change takes rows and days out of the flow at
// once, then slides the ones still in it from where they were. Leaving ones
// hold still as they fade, so they don't pile up where the gaps close. Only
// transforms and opacity animate, since animating layout stutters in WebKit.
const slide = {
  duration: 240,
  easing: "cubic-bezier(0.23, 1, 0.32, 1)",
};

type Spot = { readonly top: number; readonly inFlow: boolean };

const spot = (el: Element, rect = el.getBoundingClientRect()): Spot => ({
  top: rect.top,
  inFlow: getComputedStyle(el).position !== "absolute",
});

export function Schedule(props: {
  readonly weeks: Array.NonEmptyReadonlyArray<ScheduleWeek>;
  readonly toRows: (events: EventsResponse) => readonly ScheduleRow[];
  readonly previewId: string | undefined;
  readonly pinnedSubject: Subject | undefined;
}) {
  const [weekIndex, setWeekIndex] = createSignal(0);
  const week = () => props.weeks[weekIndex()] ?? props.weeks[0];
  const block = () => Math.floor(weekIndex() / EventsBlockWeeks);
  // This week's block is the API's default, so it can load before the
  // timezone does; later ones are named by their first week.
  const blockWeek = (index: number) =>
    Match.value(index).pipe(
      Match.when(0, () => undefined),
      Match.orElse(() => props.weeks[index * EventsBlockWeeks]?.start),
    );
  // Every block paged into so far, and the one after the furthest, stay read
  // so the router keeps them cached; paging back never waits on a refetch.
  const reached = createMemo((furthest: number | undefined) =>
    Math.max(furthest ?? 0, block()),
  );
  const kept = () =>
    Array.range(
      0,
      Math.min(
        reached() + 1,
        Math.ceil(props.weeks.length / EventsBlockWeeks) - 1,
      ),
    );
  // The pin on screen trails the prop just long enough to measure the old
  // layout, and slides run once the new one renders.
  const [pinnedSubject, setPinnedSubject] = createSignal(
    untrack(() => props.pinnedSubject),
  );
  let section: HTMLElement | undefined;
  let from: Map<Element, Spot> | undefined;
  let slides: Animation[] = [];
  const movers = () => [
    ...(section?.querySelectorAll(
      ".dashboard-schedule-day, .dashboard-schedule-row",
    ) ?? []),
  ];
  createEffect(
    () => props.pinnedSubject,
    (team) => {
      if (
        team?.id !== pinnedSubject()?.id &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        from = new Map(movers().map((el) => [el, spot(el)]));
      }
      setPinnedSubject(team);
    },
  );
  createEffect(pinnedSubject, () => {
    const before = from;
    if (!before) return;
    from = undefined;
    slides.forEach((animation) => {
      animation.cancel();
    });
    // Every read before any write, or each animation forces another layout.
    // A row off screen on both ends has nothing to show.
    const moved = movers().flatMap((el) => {
      const was = before.get(el);
      if (!was) return [];
      const rect = el.getBoundingClientRect();
      const now = spot(el, rect);
      const onScreen = (y: number) => y < innerHeight && y + rect.height > 0;
      const offset = was.top - now.top;
      return (was.inFlow || now.inFlow) &&
        Math.abs(offset) >= 1 &&
        (onScreen(was.top) || onScreen(now.top))
        ? [{ el, offset, leaving: !now.inFlow }]
        : [];
    });
    slides = moved.map(({ el, offset, leaving }) => {
      const start = `translateY(${offset.toString()}px)`;
      return el.animate(
        [{ transform: start }, { transform: leaving ? start : "none" }],
        slide,
      );
    });
  });

  const focusedId = () => pinnedSubject()?.id ?? props.previewId;
  const isFocused = (row: ScheduleRow) =>
    row.subjects.some((subject) => subject.id === focusedId());

  const emptyMessage = () => {
    const subject = pinnedSubject()?.details.display;
    return subject ? `No ${subject} events listed.` : "No events listed.";
  };
  const weekRows = (index: number) => (
    <WeekRows
      block={blockWeek(index)}
      week={week()}
      toRows={props.toRows}
      isFocused={isFocused}
      pinned={pinnedSubject() !== undefined}
      emptyMessage={emptyMessage()}
    />
  );

  return (
    <section
      ref={section}
      class="dashboard-schedule"
      aria-labelledby="schedule-heading"
      data-focus={
        pinnedSubject() ? "pin" : props.previewId ? "preview" : undefined
      }
    >
      <div class="dashboard-schedule-header">
        <h2 id="schedule-heading" aria-live="polite">
          {week().name}
          <Show when={week().name !== week().range}>
            <span class="visually-hidden">, {week().range}</span>
          </Show>
        </h2>
        <div class="dashboard-schedule-pager">
          <PageButton
            direction="previous"
            disabled={weekIndex() === 0}
            onClick={() => {
              setWeekIndex((index) => index - 1);
            }}
          />
          <PageButton
            direction="next"
            disabled={weekIndex() === props.weeks.length - 1}
            onClick={() => {
              setWeekIndex((index) => index + 1);
            }}
          />
        </div>
      </div>
      {/* Each block gets its own boundaries, so paging into one that hasn't
          loaded shows placeholders while the heading moves on. The first
          has no Loading: the page holds for it, as it does for the rest of
          its data. */}
      <For each={[block()]}>
        {(index) => (
          <Errored
            fallback={(_error, reset) => {
              // The error stays up until the retry settles, so the button
              // shows it's busy until then.
              const [retrying, setRetrying] = createOptimistic(false);
              return (
                <div
                  class="dashboard-load-error dashboard-schedule-error"
                  role="alert"
                >
                  <p class="form-error">We couldn't load this week.</p>
                  <button
                    class="btn btn-secondary"
                    type="button"
                    disabled={retrying()}
                    onClick={() => {
                      setRetrying(true);
                      revalidate(getEvents.keyFor(blockWeek(index)));
                      reset();
                    }}
                  >
                    Try again
                  </button>
                </div>
              );
            }}
          >
            <Show when={index > 0} fallback={weekRows(index)}>
              <Loading fallback={<SkeletonDay />}>{weekRows(index)}</Loading>
            </Show>
          </Errored>
        )}
      </For>
      <For each={kept()}>
        {(index) => (
          <Errored fallback={null}>
            <Loading>
              <Preload block={blockWeek(index)} />
            </Loading>
          </Errored>
        )}
      </For>
    </section>
  );
}

// The week's games from its block of events, grouped by day.
function WeekRows(props: {
  readonly block: string | undefined;
  readonly week: ScheduleWeek;
  readonly toRows: (events: EventsResponse) => readonly ScheduleRow[];
  readonly isFocused: (row: ScheduleRow) => boolean;
  readonly pinned: boolean;
  readonly emptyMessage: string;
}) {
  const events = createMemo(() => getEvents(props.block));
  const rows = createMemo(() =>
    props
      .toRows(events())
      .filter(
        (row) =>
          row.day.date >= props.week.start && row.day.date <= props.week.end,
      ),
  );
  const days = createMemo(() =>
    Object.entries(
      Array.groupBy(
        rows().map((row, index) => ({ row, index })),
        ({ row }) => row.day.date,
      ),
    ),
  );

  return (
    <Show
      when={rows().length > 0}
      fallback={<p class="dashboard-schedule-empty">{props.emptyMessage}</p>}
    >
      <For each={days()}>
        {([, rows]) => (
          <div
            class="dashboard-schedule-group"
            data-focused={
              rows.some(({ row }) => props.isFocused(row)) ? "true" : undefined
            }
          >
            <DayHeading day={rows[0].row.day} />
            <ol class="dashboard-schedule-list">
              <For each={rows}>
                {({ row, index }) => (
                  <li
                    class="dashboard-schedule-row"
                    style={{ "--row-index": index }}
                    data-focused={props.isFocused(row) ? "true" : undefined}
                  >
                    {row._tag === "mma_card" ? (
                      <UfcCard card={row} />
                    ) : (
                      <div class="dashboard-schedule-line">
                        <RowLine row={row} />
                      </div>
                    )}
                  </li>
                )}
              </For>
            </ol>
          </div>
        )}
      </For>
      <Show when={props.pinned && !rows().some(props.isFocused)}>
        <p class="dashboard-schedule-empty">{props.emptyMessage}</p>
      </Show>
    </Show>
  );
}

// Reads a block so the router keeps it cached. It renders nothing, and a
// failure stays silent until the block is shown.
function Preload(props: { readonly block: string | undefined }) {
  const events = createMemo(() => getEvents(props.block));
  return <>{void events()}</>;
}

// Holds a day's place while its block loads.
function SkeletonDay() {
  return (
    <div class="dashboard-schedule-group" aria-busy="true">
      <span class="dashboard-schedule-placeholder" />
      <ol class="dashboard-schedule-list">
        <For each={[0, 1, 2]}>
          {() => (
            <li class="dashboard-schedule-row">
              <span class="dashboard-schedule-placeholder" />
            </li>
          )}
        </For>
      </ol>
    </div>
  );
}

// Disabled at either end without leaving the tab order, so focus stays put.
function PageButton(props: {
  readonly direction: "previous" | "next";
  readonly disabled: boolean;
  readonly onClick: () => void;
}) {
  return (
    <button
      class="btn btn-secondary dashboard-schedule-page"
      type="button"
      data-direction={props.direction}
      aria-label={
        props.direction === "previous" ? "Previous week" : "Next week"
      }
      aria-disabled={props.disabled ? "true" : undefined}
      onClick={() => {
        if (!props.disabled) props.onClick();
      }}
    />
  );
}

function DayHeading(props: { readonly day: ScheduleDay }) {
  return (
    <h3 class="dashboard-schedule-day">
      {props.day.name}{" "}
      <time class="dashboard-schedule-date" datetime={props.day.date}>
        {props.day.label}
      </time>
    </h3>
  );
}

function RowLine(props: { readonly row: ScheduleRow }) {
  return (
    <>
      <time class="dashboard-schedule-time" datetime={props.row.startsAt}>
        {props.row.time}
      </time>
      <span class="dashboard-schedule-glyph" aria-hidden="true">
        {getSubjectLogo(props.row.subjects[0].details)}
      </span>
      <div class="dashboard-schedule-matchup">
        <Headline row={props.row} />
        <Show when={props.row.label}>
          {(label) => <span class="dashboard-schedule-label">{label()}</span>}
        </Show>
      </div>
      <span class="dashboard-schedule-league">
        {props.row.subjects[0].details.league.id.toUpperCase()}
      </span>
    </>
  );
}

// Bold marks what you follow; a card nobody picked a fighter on stays plain.
function Headline(props: { readonly row: ScheduleRow }) {
  return Match.value(props.row).pipe(
    Match.tag("sports_game", (game) => (
      <>
        <strong>{game.title}</strong>
        <Show when={game.opponent}>
          {" "}
          <span>{game.matchup}</span>{" "}
          <Show
            when={game.opponentTeam}
            fallback={<span>{game.opponent}</span>}
          >
            {(team) => (
              <>
                <span aria-hidden="true">{getSubjectLogo(team().details)}</span>{" "}
                <strong>{game.opponent}</strong>
              </>
            )}
          </Show>
        </Show>
      </>
    )),
    Match.tag("mma_card", (card) => (
      <Show when={card.headliners.length > 0} fallback={card.title}>
        <For each={card.headliners}>
          {(headliner, index) => (
            <>
              {index() > 0 && (
                <>
                  {" "}
                  <span>vs</span>{" "}
                </>
              )}
              {headliner.followed ? (
                <strong>{headliner.name}</strong>
              ) : (
                headliner.name
              )}
            </>
          )}
        </For>
      </Show>
    )),
    Match.exhaustive,
  );
}

// The whole row opens the card.
function UfcCard(props: {
  readonly card: Extract<ScheduleRow, { readonly _tag: "mma_card" }>;
}) {
  return (
    <details class="ufc-card-details">
      <summary class="dashboard-schedule-line ufc-card-summary">
        <RowLine row={props.card} />
      </summary>
      <Show
        when={props.card.sections.length > 0}
        fallback={<p class="ufc-card-empty">Fight lineup to be announced.</p>}
      >
        <div class="ufc-card-content">
          <For each={props.card.sections}>
            {(section) => (
              <section class="ufc-card-section" aria-label={section.name}>
                <span class="ufc-card-time">{section.time}</span>
                <span class="ufc-card-placement" aria-hidden="true">
                  {section.name}
                </span>
                <ol class="ufc-card-fights">
                  <For each={section.fights}>
                    {(fight) => (
                      <li>
                        {fight.fighters.join(" vs ")}
                        {fight.fighters.length === 1 && " vs TBD"}
                      </li>
                    )}
                  </For>
                </ol>
              </section>
            )}
          </For>
        </div>
      </Show>
    </details>
  );
}
