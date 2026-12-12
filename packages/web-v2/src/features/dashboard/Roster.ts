import type { Subject, SubjectId } from "@dtpt/core/modules/subjects/schema";
import type { Html } from "effect/ui/html";

import {
  getSubjectAbbreviation,
  getSubjectLogo,
} from "../../lib/catalog/index.js";

type RosterOptions<Msg> = {
  readonly subjects: readonly Subject[];
  readonly capacity: number;
  readonly editing: boolean;
  readonly saving: boolean;
  readonly onAdd: Msg;
  readonly onRemove: (subject: Subject) => Msg;
  readonly focusedId: string | undefined;
  readonly pinnedId: string | undefined;
  readonly onPreview: (id: SubjectId | undefined) => Msg;
  readonly onPin: (subject: Subject) => Msg;
};

function subjectLabel<Msg>(h: Html.H<Msg>, subject: Subject) {
  const { details } = subject;
  return [
    h.span
      .class("team-glyph")
      .attr("aria-hidden", "true")
      .children(getSubjectLogo(details)),
    h.span
      .class("roster-team-text")
      .children(
        h.span.class("team-abbr").children(getSubjectAbbreviation(details)),
        h.span
          .class("team-name")
          .children(
            details._tag === "sports_team" && [
              details.name,
              h.span.attr("aria-hidden", "true").children(" · "),
            ],
            details.league.id.toUpperCase(),
          ),
      ),
  ];
}

export function Roster<Msg>(h: Html.H<Msg>, options: RosterOptions<Msg>) {
  const { subjects, capacity, editing, saving } = options;
  return h.div.class("roster").children(
    subjects.map((subject) =>
      editing
        ? h.div
            .key(subject.id)
            .class("roster-team")
            .children(
              subjectLabel(h, subject),
              h.button
                .class("roster-remove")
                .attrs({
                  type: "button",
                  "aria-label": `Remove ${subject.details.display}`,
                })
                .disabled(saving)
                .on("click", options.onRemove(subject))
                .children("×"),
            )
        : h.button
            .key(subject.id)
            .class("roster-team")
            .attrs({
              type: "button",
              "data-focused":
                options.focusedId === subject.id ? "true" : undefined,
              "aria-pressed":
                options.pinnedId === subject.id ? "true" : "false",
              "aria-label": `Show only ${subject.details.display} events`,
            })
            .on("click", options.onPin(subject))
            .on("pointerenter", ({ pointerType }) =>
              pointerType === "mouse"
                ? options.onPreview(subject.id)
                : undefined,
            )
            .on("pointerleave", ({ pointerType }) =>
              pointerType === "mouse"
                ? options.onPreview(undefined)
                : undefined,
            )
            .children(subjectLabel(h, subject)),
    ),
    Array.from({ length: capacity - subjects.length }, (_, index) => {
      if (index === 0 && !editing) {
        return h.button
          .class("roster-slot")
          .attr("type", "button")
          .on("click", options.onAdd)
          .children("+ Add pick");
      }
      if (index === 0 && subjects.length === 0) {
        return h.p
          .class("roster-slot roster-slot-error")
          .attr("role", "alert")
          .children("Make a pick to save");
      }
      return h.div.class("roster-slot").attr("aria-hidden", "true");
    }),
  );
}
