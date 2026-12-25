import type { Subject } from "@dtpt/core/modules/subjects/schema";
import { Predicate } from "effect";
import {
  createMemo,
  createSignal,
  createUniqueId,
  For,
  onSettled,
  Show,
} from "solid-js";

import { getSubjectLogo } from "../catalog/index.js";
import { getVisibleUfcFighters } from "../catalog/ufc.js";
import {
  loadTransliteration,
  needsTransliteration,
  searchKey,
} from "../search.js";

export function UfcPicker(props: {
  readonly subjects: readonly Subject[];
  readonly selected: ReadonlySet<string>;
  readonly rejectedSelectionId?: string | undefined;
  readonly onToggle: (subject: Subject) => void;
}) {
  const [search, setSearch] = createSignal("");
  const [transliteration, setTransliteration] =
    createSignal<Awaited<ReturnType<typeof loadTransliteration>>>();
  const searchId = `ufc-fighter-search-${createUniqueId()}`;
  const coverage = createMemo(() =>
    props.subjects
      .filter((subject) => Predicate.isTagged(subject.details, "mma_tracking"))
      .toSorted((a, b) => {
        const numbered = (subject: Subject) =>
          Predicate.isTagged(subject.details, "mma_tracking") &&
          subject.details.scope === "numbered";
        return Number(numbered(b)) - Number(numbered(a));
      }),
  );
  const fighters = createMemo(() =>
    getVisibleUfcFighters(
      props.subjects,
      search(),
      transliteration()?.transliterate,
    ),
  );
  const searching = () =>
    searchKey(search(), transliteration()?.transliterate).length > 0;
  // Until transliteration arrives, an empty result may only mean the fold
  // could not read the query.
  const unread = () => !transliteration() && needsTransliteration(search());
  let list: HTMLDivElement | undefined;

  onSettled(() => () => {
    document.body.style.removeProperty("min-height");
  });

  return (
    <div class="ufc-picker">
      <fieldset class="form-section ufc-cards">
        <legend class="form-label">Cards</legend>
        <div class="team-grid ufc-coverage">
          <For each={coverage()}>
            {(subject) => {
              const numbered =
                Predicate.isTagged(subject.details, "mma_tracking") &&
                subject.details.scope === "numbered";

              return (
                <button
                  type="button"
                  class="team-card ufc-coverage-tile"
                  aria-label={
                    numbered
                      ? "PPVs: numbered UFC events"
                      : "All UFC cards: numbered events and Fight Nights"
                  }
                  aria-pressed={
                    props.selected.has(subject.id) ? "true" : "false"
                  }
                  data-rejected={
                    props.rejectedSelectionId === subject.id
                      ? "true"
                      : undefined
                  }
                  onClick={() => {
                    props.onToggle(subject);
                  }}
                >
                  <span class="team-glyph" aria-hidden="true">
                    {getSubjectLogo(subject.details)}
                  </span>
                  <span class="team-abbr">{numbered ? "PPVs" : "All"}</span>
                  <span class="team-name">
                    {numbered ? "Numbered events" : "Plus Fight Nights"}
                  </span>
                </button>
              );
            }}
          </For>
        </div>
      </fieldset>
      <div class="form-section">
        <label class="form-label" for={searchId}>
          Fighters
        </label>
        <input
          id={searchId}
          type="search"
          class="form-input"
          placeholder="Search fighters"
          value={search()}
          onInput={(event) => {
            // Fewer results can shorten the page under the scroll position,
            // and the browser would clamp the scroll and move this input. Hold
            // the page down to the viewport's bottom; the slack sits above the
            // footer.
            document.body.style.minHeight = `${String(scrollY + innerHeight)}px`;
            const text = event.currentTarget.value;
            setSearch(text);
            if (needsTransliteration(text)) {
              // On failure the folded results stay; the next keystroke retries.
              void loadTransliteration().then(
                setTransliteration,
                () => undefined,
              );
            }
            list?.scrollTo({ top: 0 });
          }}
        />
        <div
          ref={list}
          class="ufc-fighter-list"
          role="group"
          aria-label={searching() ? "Matching fighters" : "Men's P4P top 15"}
        >
          <For
            each={fighters()}
            fallback={
              <p class="ufc-empty">
                {searching() && !unread()
                  ? "No matching fighters."
                  : "Search to find a fighter."}
              </p>
            }
          >
            {(fighter) => (
              <button
                type="button"
                class="ufc-fighter-row"
                aria-pressed={props.selected.has(fighter.id) ? "true" : "false"}
                data-rejected={
                  props.rejectedSelectionId === fighter.id ? "true" : undefined
                }
                onClick={() => {
                  props.onToggle(fighter);
                }}
              >
                <Show when={!searching()}>
                  <span class="ufc-fighter-rank">
                    <span class="visually-hidden">P4P rank </span>
                    {fighter.details.p4p}
                  </span>
                </Show>
                <span class="ufc-fighter-name">{fighter.details.display}</span>
                <span class="ufc-fighter-check" aria-hidden="true">
                  {props.selected.has(fighter.id) ? "✓" : "+"}
                </span>
              </button>
            )}
          </For>
        </div>
      </div>
    </div>
  );
}
