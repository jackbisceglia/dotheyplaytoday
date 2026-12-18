import { AsyncResult } from "effect/reactivity";
import type { View } from "effect/ui";
import type { Html } from "effect/ui/html";

import type { GetSubjects } from "../../lib/queries/subjects.js";
import { SubjectPicker } from "./SubjectPicker.js";

type CatalogPickerOptions<Msg, R> = {
  readonly subjects: AsyncResult.AsyncResult<
    typeof GetSubjects.success.Type,
    typeof GetSubjects.error.Type
  >;
  readonly selection: Omit<typeof SubjectPicker.props.Type, "subjects">;
  readonly onToggle: (event: typeof SubjectPicker.events.Type) => Msg;
  readonly onRetry: Msg;
  readonly summary?: View.Input<Msg, R>;
};

export const CatalogPicker = <Msg, R>(
  h: Html.H<Msg>,
  options: CatalogPickerOptions<Msg, R>,
) =>
  AsyncResult.match(options.subjects, {
    onInitial: () => h.p.attr("role", "status").children("Loading teams…"),
    onFailure: () =>
      h.p
        .class("form-error dashboard-load-error")
        .attr("role", "alert")
        .children(
          "We couldn't load the available picks. ",
          h.button
            .class("btn btn-secondary")
            .attr("type", "button")
            .on("click", options.onRetry)
            .children("Try again"),
        ),
    onSuccess: ({ value }) =>
      SubjectPicker(h, {
        key: "subject-picker",
        props: { ...options.selection, subjects: value },
        onEmit: { Toggled: options.onToggle },
        slots: { summary: options.summary },
      }),
  });
