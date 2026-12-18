import { UpdateSubscriptionsRequest } from "@dtpt/core/contracts/subscription";
import { exactOptional } from "@dtpt/core/lib/utils";
import { Subject, SubjectId } from "@dtpt/core/modules/subjects/schema";
import { SubscriptionPolicy } from "@dtpt/core/modules/subscriptions/policy";
import { toggleSubscriptionSelection } from "@dtpt/core/modules/subscriptions/selection";
import { Effect, Schema } from "effect";
import { HttpClient } from "effect/http";
import { AsyncResult } from "effect/reactivity";
import { Command, Component, Router, UiSchema, type View } from "effect/ui";
import { Html, HtmlCommand } from "effect/ui/html";

import { withApiClient } from "../../lib/api.js";
import { GetEvents } from "../../lib/queries/events.js";
import {
  GetPreferences,
  PreferencesResponse,
} from "../../lib/queries/preferences.js";
import { GetSubjects, RetrySubjects } from "../../lib/queries/subjects.js";
import { AppRoute, HomeRoute } from "../../lib/routes.js";
import { isValidSendTime, sendTime } from "../../lib/time.js";
import { dismissToast, showToast, ToastProvider } from "../../ui/Toast.js";
import { CatalogPicker } from "../subject-picker/CatalogPicker.js";
import { Roster } from "./Roster.js";
import { Schedule, ScheduleRows } from "./Schedule.js";
import { SendTimeSentence } from "./SendTimeSentence.js";

const capacity = SubscriptionPolicy.subject.constraints.max;
const capacityToastId = "dashboard-pick-capacity";
const saveErrorToastId = "dashboard-save-error";

const subjectKey = ({ id, details }: Subject) =>
  details._tag === "sports_team"
    ? `${details.league.id}-${details.abbreviation.toLowerCase()}`
    : id;

const savedSubjects = (preferences: PreferencesResponse) =>
  preferences.subscriptions.map(({ subject }) => subject);

const savedTimes = (preferences: PreferencesResponse) => [
  ...new Set(
    preferences.subscriptions.map(
      ({ schedule }) => schedule.sendAtSecondsLocal,
    ),
  ),
];

export class UpdateSubscriptions extends Command.Service<UpdateSubscriptions>()(
  "UpdateSubscriptions",
  {
    args: { payload: UpdateSubscriptionsRequest },
    success: Schema.Void,
    error: Schema.Literal("UpdateSubscriptionsFailed"),
    invalidates: () => [GetPreferences, GetEvents],
  },
) {
  static readonly layer = this.toLayer(
    Effect.map(
      HttpClient.HttpClient,
      (transport) =>
        ({ payload }) =>
          withApiClient((api) => api.subscription.update({ payload })).pipe(
            Effect.provideService(HttpClient.HttpClient, transport),
            Effect.asVoid,
            Effect.mapError(() => "UpdateSubscriptionsFailed" as const),
          ),
    ),
  );
}

const Message = UiSchema.TaggedEnum({
  BeganEditing: {},
  CancelledEditing: {},
  ToggledSubject: { subject: Subject },
  PreviewedSubject: { id: Schema.UndefinedOr(SubjectId) },
  PinnedSubject: { subject: Subject },
  ReplayedRejection: { id: SubjectId, attempt: Schema.Int },
  ClearedRejection: {},
  ChangedSendTime: { seconds: Schema.Number },
  RetriedSubjects: {},
  Submitted: {},
  Saved: {},
  SaveFailed: {},
});

const ClearRejection = Command.make(
  "EditPicks/clearRejection",
  { mode: "switch" },
  () => Effect.as(Effect.sleep(280), Message.ClearedRejection()),
);
const clearRejection = ClearRejection.make();
const stopRejection = Command.interrupt(ClearRejection);

const editorHeadingRef = Html.ref("editorHeading", "h2");
const editButtonRef = Html.ref("dashboardEdit", "button");
const focusEditor = HtmlCommand.focus(editorHeadingRef, () => Component.noop);
const focusEdit = HtmlCommand.focus(editButtonRef, () => Component.noop);

export function DashboardHeading<Msg>(
  h: Html.H<Msg>,
  action?: View.Input<Msg>,
) {
  return h.div
    .class("dashboard-heading")
    .children(
      h.h1
        .id("dashboard-title")
        .class("dashboard-title")
        .children("Welcome ", h.em("back.")),
      action,
    );
}

export const EditPicks = Html.component({
  name: "EditPicks",
  props: Schema.Struct({
    route: HomeRoute,
    preferences: PreferencesResponse,
    subjects: AsyncResult.Schema({
      success: GetSubjects.success,
      error: GetSubjects.error,
    }),
    rows: ScheduleRows,
  }),
  model: Schema.Struct({
    mode: Schema.Literals(["view", "editing", "saving"]),
    picks: Schema.Array(Subject),
    seconds: Schema.Number,
    message: Schema.NullOr(Schema.String),
    hoveredId: Schema.UndefinedOr(SubjectId),
    rejectedSelectionId: Schema.NullOr(SubjectId),
    rejectionAttempt: Schema.Int,
  }),
  message: Message,
  restore: false,
}).make({
  init: () => ({
    mode: "view",
    picks: [],
    seconds: sendTime.default,
    message: null,
    hoveredId: undefined,
    rejectedSelectionId: null,
    rejectionAttempt: 0,
  }),
  update: {
    BeganEditing: ($) =>
      $.evolve({
        mode: "editing",
        picks: savedSubjects($.props.preferences),
        seconds: savedTimes($.props.preferences)[0] ?? sendTime.default,
        message: null,
        hoveredId: undefined,
      })
        .run(focusEditor)
        .run(
          Router.patchSearch(
            AppRoute,
            $.props.route,
            { team: undefined },
            { history: "replace" },
          ).pipe(Command.asNoop),
        ),
    CancelledEditing: ($) =>
      $.model.mode !== "editing"
        ? $.model
        : $.evolve({
            mode: "view",
            rejectedSelectionId: null,
            rejectionAttempt: $.model.rejectionAttempt + 1,
          })
            .run(stopRejection, focusEdit)
            .send(ToastProvider, dismissToast(capacityToastId))
            .send(ToastProvider, dismissToast(saveErrorToastId)),
    ToggledSubject: ($, { subject }) => {
      if ($.model.mode !== "editing") return $.model;
      const picks = toggleSubscriptionSelection($.model.picks, subject);
      const attempt = $.model.rejectionAttempt + 1;
      if (picks.length <= capacity) {
        return $.evolve({
          picks,
          rejectedSelectionId: null,
          rejectionAttempt: attempt,
        })
          .run(stopRejection)
          .send(ToastProvider, dismissToast(capacityToastId))
          .send(ToastProvider, dismissToast(saveErrorToastId));
      }

      const repeat = $.model.rejectedSelectionId === subject.id;
      return $.evolve({
        rejectedSelectionId: repeat ? null : subject.id,
        rejectionAttempt: attempt,
      })
        .run(
          ...(repeat
            ? [
                stopRejection,
                HtmlCommand.waitForPaint(() =>
                  Message.ReplayedRejection({ id: subject.id, attempt }),
                ),
              ]
            : [clearRejection]),
        )
        .send(
          ToastProvider,
          showToast({
            id: capacityToastId,
            description: `You can make up to ${String(capacity)} picks. Remove one to make room.`,
            timeout: 2400,
          }),
        );
    },
    ReplayedRejection: ($, { id, attempt }) =>
      attempt === $.model.rejectionAttempt
        ? $.evolve({ rejectedSelectionId: id }).run(clearRejection)
        : $.model,
    ClearedRejection: ($) => $.evolve({ rejectedSelectionId: null }),
    PreviewedSubject: ($, { id }) => $.evolve({ hoveredId: id }),
    PinnedSubject: ($, { subject }) => {
      const key = subjectKey(subject);
      return $.run(
        Router.patchSearch(
          AppRoute,
          $.props.route,
          { team: $.props.route.search.team === key ? undefined : key },
          { history: "replace" },
        ).pipe(Command.asNoop),
      );
    },
    ChangedSendTime: ($, { seconds }) =>
      $.evolve({ seconds }).send(ToastProvider, dismissToast(saveErrorToastId)),
    RetriedSubjects: ($) => $.run(RetrySubjects.make().pipe(Command.asNoop)),
    Submitted: ($) => {
      if ($.model.mode !== "editing") return $.model;
      const [firstId, ...otherIds] = $.model.picks.map(({ id }) => id);
      if (firstId === undefined) return $.model;
      const sendAtSecondsLocal = $.model.seconds;
      if (!isValidSendTime(sendAtSecondsLocal)) {
        return $.send(
          ToastProvider,
          showToast({
            id: saveErrorToastId,
            description: "Choose a valid send time.",
            type: "error",
          }),
        );
      }

      return $.evolve({
        mode: "saving",
        rejectedSelectionId: null,
        rejectionAttempt: $.model.rejectionAttempt + 1,
      })
        .send(ToastProvider, dismissToast(saveErrorToastId))
        .send(ToastProvider, dismissToast(capacityToastId))
        .run(
          stopRejection,
          UpdateSubscriptions.make({
            payload: {
              subjectIds: [firstId, ...otherIds],
              schedule: { _tag: "fixed_local_time", sendAtSecondsLocal },
            },
          }).pipe(
            Command.match({
              onSuccess: () => Message.Saved(),
              onFailure: () => Message.SaveFailed(),
            }),
          ),
        );
    },
    Saved: ($) =>
      $.evolve({
        mode: "view",
        message: "Your picks and send time are saved.",
      }).run(focusEdit),
    SaveFailed: ($) =>
      $.evolve({ mode: "editing" }).send(
        ToastProvider,
        showToast({
          id: saveErrorToastId,
          description:
            "We couldn't save your changes. Your picks are still here; try again.",
          type: "error",
        }),
      ),
  },
  view: (h, model) => {
    const editing = model.mode !== "view";
    const saving = model.mode === "saving";
    const saved = savedSubjects(h.props.preferences);
    const picks = editing ? model.picks : saved;
    const empty = picks.length === 0;
    const pinnedSubject = saved.find(
      (subject) => subjectKey(subject) === h.props.route.search.team,
    );
    return h.form
      .class("dashboard-form")
      .attr("data-editing", editing ? "true" : undefined)
      .on("submit", Message.Submitted(), { preventDefault: "always" })
      .children(
        DashboardHeading(
          h,
          h.button
            .class("dashboard-edit")
            .ref(editButtonRef)
            .attrs({
              type: "button",
              "aria-hidden": editing ? "true" : undefined,
            })
            .disabled(editing)
            .on("click", Message.BeganEditing())
            .children("Edit"),
        ),
        SendTimeSentence(h, {
          savedTimes: savedTimes(h.props.preferences),
          editing,
          saving,
          seconds: model.seconds,
          onChange: (seconds) => Message.ChangedSendTime({ seconds }),
        }),
        h.p
          .class("visually-hidden")
          .attr("aria-live", "polite")
          .children(
            `${String(picks.length)} of ${String(capacity)} picks selected`,
          ),
        Roster(h, {
          subjects: picks,
          capacity,
          editing,
          saving,
          onAdd: Message.BeganEditing(),
          onRemove: (subject) => Message.ToggledSubject({ subject }),
          focusedId: pinnedSubject?.id ?? model.hoveredId,
          pinnedId: pinnedSubject?.id,
          onPreview: (id) => Message.PreviewedSubject({ id }),
          onPin: (subject) => Message.PinnedSubject({ subject }),
        }),
        editing
          ? [
              h.section
                .class("dashboard-section")
                .attr("aria-labelledby", "editor-heading")
                .children(
                  h.h2
                    .id("editor-heading")
                    .class("visually-hidden")
                    .ref(editorHeadingRef)
                    .attr("tabindex", "-1")
                    .children("Make your picks"),
                  h.fieldset
                    .class("dashboard-picker")
                    .attr("disabled", saving ? "" : undefined)
                    .attr(
                      "data-full",
                      picks.length >= capacity ? "true" : undefined,
                    )
                    .children(
                      CatalogPicker<typeof Message.Type, never>(h, {
                        subjects: h.props.subjects,
                        selection: {
                          selected: picks.map(({ id }) => id),
                          ...exactOptional(
                            model.rejectedSelectionId ?? undefined,
                            (id) => ({ rejectedSelectionId: id }),
                          ),
                        },
                        onToggle: ({ subject }) =>
                          Message.ToggledSubject({ subject }),
                        onRetry: Message.RetriedSubjects(),
                      }),
                    ),
                ),
              h.div.class("dashboard-actions").children(
                h.div.class("dashboard-actions-inner").children(
                  h.button
                    .class("btn btn-secondary")
                    .attr("type", "button")
                    .disabled(saving)
                    .on("click", Message.CancelledEditing())
                    .children("Cancel"),
                  h.button
                    .class("btn btn-primary")
                    .attr("type", "submit")
                    .disabled(saving || empty)
                    .attr("data-unavailable", empty ? "true" : undefined)
                    .children(saving ? "Saving…" : "Save"),
                ),
              ),
            ]
          : Schedule(h, {
              key: "schedule",
              props: {
                rows: h.props.rows,
                previewId: model.hoveredId,
                pinnedSubject,
              },
            }),
        model.message !== null &&
          h.p
            .class("form-hint dashboard-feedback")
            .attr("role", "status")
            .children(model.message),
      );
  },
});
