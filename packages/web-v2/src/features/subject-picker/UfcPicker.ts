import { Subject, SubjectId } from "@dtpt/core/modules/subjects/schema";
import { Effect, Option, Predicate, Schema, Stream } from "effect";
import { Command, Renderer, Subscription, UiSchema } from "effect/ui";
import { Html } from "effect/ui/html";

import { getVisibleUfcFighters } from "../../lib/catalog/ufc.js";
import { searchKey } from "../../lib/search.js";

export const PickerSelection = {
  subjects: Schema.Array(Subject),
  selected: Schema.Array(SubjectId),
  rejectedSelectionId: Schema.optionalKey(SubjectId),
};

export const PickerEvents = UiSchema.TaggedEnum({
  Toggled: { subject: Subject },
});

const Message = UiSchema.TaggedEnum({
  Toggled: { subject: Subject },
  EditedSearch: { value: Schema.String },
  UpdatedSearch: { value: Schema.String },
});

const listRef = Html.ref("fighterList", "div");

const UpdateSearch = Command.make(
  "UfcPicker.updateSearch",
  { args: { value: Schema.String }, mode: "switch" },
  ({ value }) =>
    Renderer.Refs.use((refs) => refs.lookup(listRef)).pipe(
      Effect.tap((list) =>
        Effect.sync(() => {
          if (Option.isNone(list) || typeof window === "undefined") return;
          // Keep the input under the pointer when filtering shortens the page.
          document.body.style.minHeight = `${String(window.scrollY + window.innerHeight)}px`;
          list.value.scrollTo({ top: 0 });
        }),
      ),
      Effect.as(Message.UpdatedSearch({ value })),
    ),
);

const releaseScrollAnchor = Subscription.make(
  "UfcPicker/scroll-anchor",
  Stream.fromEffect(
    Effect.never.pipe(
      Effect.ensuring(
        Effect.sync(() => {
          if (typeof document !== "undefined")
            document.body.style.removeProperty("min-height");
        }),
      ),
    ),
  ),
);

export const UfcPicker = Html.component({
  name: "UfcPicker",
  props: Schema.Struct(PickerSelection),
  model: Schema.Struct({ search: Schema.String, searched: Schema.Boolean }),
  message: Message,
  events: PickerEvents,
  restore: false,
}).make({
  init: () => ({ search: "", searched: false }),
  subscriptions: ({ model }) => [model.searched && releaseScrollAnchor],
  update: {
    Toggled: ($, { subject }) => $.emit(PickerEvents.Toggled({ subject })),
    EditedSearch: ($, { value }) =>
      $.evolve({ searched: true }).run(UpdateSearch.make({ value })),
    UpdatedSearch: ($, { value }) => $.evolve({ search: value }),
  },
  view: (h, { search }) => {
    const coverage = h.props.subjects
      .flatMap((subject) =>
        Predicate.isTagged(subject.details, "mma_tracking")
          ? [{ subject, numbered: subject.details.scope === "numbered" }]
          : [],
      )
      .toSorted((a, b) => Number(b.numbered) - Number(a.numbered));
    const fighters = getVisibleUfcFighters(h.props.subjects, search);
    const searching = searchKey(search).length > 0;
    const selected = new Set(h.props.selected);
    const searchId = h.id("fighter-search");

    return h.div.class("ufc-picker").children(
      h.fieldset.class("form-section ufc-cards").children(
        h.legend.class("form-label").children("Cards"),
        h.div.class("ufc-coverage").children(
          coverage.map(({ subject, numbered }) =>
            h.button
              .key(subject.id)
              .class("team-card ufc-coverage-tile")
              .attrs({
                type: "button",
                "aria-label": numbered
                  ? "PPVs: numbered UFC events"
                  : "All UFC cards: numbered events and Fight Nights",
                "aria-pressed": selected.has(subject.id) ? "true" : "false",
                "data-rejected":
                  h.props.rejectedSelectionId === subject.id
                    ? "true"
                    : undefined,
              })
              .on("click", Message.Toggled({ subject }))
              .children(numbered ? "PPVs" : "All"),
          ),
        ),
      ),
      h.div.class("form-section").children(
        h.label.class("form-label").attr("for", searchId).children("Fighters"),
        h.input
          .class("form-input")
          .attrs({
            id: searchId,
            type: "search",
            placeholder: "Search fighters",
          })
          .value(search)
          .on("input", ({ value }) => Message.EditedSearch({ value })),
        h.div
          .ref(listRef)
          .class("ufc-fighter-list")
          .attrs({
            role: "group",
            "aria-label": searching ? "Matching fighters" : "Men's P4P top 15",
          })
          .children(
            fighters.length === 0
              ? h.p
                  .class("ufc-empty")
                  .children(
                    searching
                      ? "No matching fighters."
                      : "Search to find a fighter.",
                  )
              : fighters.map((fighter) =>
                  h.button
                    .key(fighter.id)
                    .class("ufc-fighter-row")
                    .attrs({
                      type: "button",
                      "aria-pressed": selected.has(fighter.id)
                        ? "true"
                        : "false",
                      "data-rejected":
                        h.props.rejectedSelectionId === fighter.id
                          ? "true"
                          : undefined,
                    })
                    .on("click", Message.Toggled({ subject: fighter }))
                    .children(
                      searching
                        ? undefined
                        : h.span
                            .class("ufc-fighter-rank")
                            .children(
                              h.span
                                .class("visually-hidden")
                                .children("P4P rank "),
                              String(fighter.details.p4p),
                            ),
                      h.span
                        .class("ufc-fighter-name")
                        .children(fighter.details.display),
                      h.span
                        .class("ufc-fighter-check")
                        .attr("aria-hidden", "true")
                        .children(selected.has(fighter.id) ? "✓" : "+"),
                    ),
                ),
          ),
      ),
    );
  },
});
