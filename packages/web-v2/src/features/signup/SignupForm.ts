import { SignupRequest } from "@dtpt/core/contracts/user";
import { exactOptional } from "@dtpt/core/lib/utils";
import { Subject, SubjectId } from "@dtpt/core/modules/subjects/schema";
import { SubscriptionPolicy } from "@dtpt/core/modules/subscriptions/policy";
import { toggleSubscriptionSelection } from "@dtpt/core/modules/subscriptions/selection";
import { EmailAddressFromString } from "@dtpt/core/modules/users/schema";
import { DateTime, Effect, Match, Option, Result, Schema } from "effect";
import { HttpClient } from "effect/http";
import { Command, Component, Renderer, UiSchema } from "effect/ui";
import { Html, HtmlCommand } from "effect/ui/html";

import { withApiClient } from "../../lib/api.js";
import {
  getSubjectAbbreviation,
  getSubjectLogo,
} from "../../lib/catalog/index.js";
import {
  defaultTimezone,
  detectTimezone,
  isValidSendTime,
  sendTime,
  sendTimeIntervals,
} from "../../lib/time.js";
import { dismissToast, showToast, ToastProvider } from "../../ui/Toast.js";
import { SubjectPicker } from "../subject-picker/SubjectPicker.js";
import { SignupSuccess, signupSuccessTitleRef } from "./SignupSuccess.js";

const decodeEmailAddress = Schema.decodeUnknownResult(EmailAddressFromString);
const subjectCapacity = SubscriptionPolicy.subject.constraints.max;
const capacityHint = `You can select up to ${String(subjectCapacity)} picks. Remove one before selecting another.`;
const capacityToastId = "signup-pick-capacity";

const getSubmitErrorMessage = (error: unknown) =>
  Match.value(error).pipe(
    Match.when(
      { _tag: "BadRequest" },
      () => "Check your email, timezone, send time, and picks, then try again.",
    ),
    Match.when(
      { _tag: "DuplicateSignup" },
      () =>
        "You already have an account. We’ve emailed you a link to sign in. Your existing picks and schedule haven’t changed.",
    ),
    Match.when(
      { _tag: "SignupRateLimited" },
      () => "Too many signup attempts. Wait a minute and try again.",
    ),
    Match.orElse(
      () =>
        "Something went wrong on our end. Your picks are still here; try submitting again.",
    ),
  );

const Message = UiSchema.TaggedEnum({
  ToggledSubject: { subject: Subject },
  ReplayedRejection: { id: SubjectId, attempt: Schema.Int },
  ClearedRejection: {},
  EditedEmail: { value: Schema.String },
  ChangedSendTime: { value: Schema.String },
  Submitted: {},
  Succeeded: {},
  Failed: { error: Schema.String },
});

export class SubmitSignup extends Command.Service<SubmitSignup>()(
  "SubmitSignup",
  {
    args: { payload: SignupRequest },
    success: Message,
    mode: "switch",
  },
) {
  static readonly layer = this.toLayer(
    Effect.map(
      HttpClient.HttpClient,
      (transport) =>
        ({ payload }) =>
          withApiClient((client) => client.user.create({ payload })).pipe(
            Effect.provideService(HttpClient.HttpClient, transport),
            Effect.match({
              onSuccess: () => Message.Succeeded(),
              onFailure: (error) =>
                Message.Failed({ error: getSubmitErrorMessage(error) }),
            }),
          ),
    ),
  );
}

const ClearRejection = Command.make(
  "SignupForm/clearRejection",
  { mode: "switch" },
  () => Effect.as(Effect.sleep(280), Message.ClearedRejection()),
);
const clearRejection = ClearRejection.make({});
const stopRejection = Command.interrupt(ClearRejection);

const rootRef = Html.ref("signupRoot", "div");
const emailRef = Html.ref("signupEmail", "input");
const sendTimeRef = Html.ref("signupSendTime", "select");

const FocusFirstPick = Command.make("SignupForm/focusFirstPick", {}, () =>
  Renderer.Refs.use((refs) => refs.lookup(rootRef)).pipe(
    Effect.tap((root) =>
      Effect.sync(() => {
        if (Option.isSome(root) && "querySelector" in root.value)
          root.value
            .querySelector<HTMLButtonElement>(".team-grids button")
            ?.focus();
      }),
    ),
    Effect.as(Component.noop),
  ),
);
const focusEmail = HtmlCommand.focus(emailRef, () => Component.noop);
const focusSendTime = Command.map(
  HtmlCommand.Focus.make({ ref: sendTimeRef }),
  () => Component.noop,
);
const focusSuccess = HtmlCommand.focus(
  signupSuccessTitleRef,
  () => Component.noop,
);

const ErrorText = Schema.NullOr(Schema.String);

export const SignupForm = Html.component({
  name: "SignupForm",
  props: Schema.Struct({ subjects: Schema.Array(Subject) }),
  model: Schema.Struct({
    selected: Schema.Array(Subject),
    rejectedSelectionId: Schema.NullOr(SubjectId),
    rejectionAttempt: Schema.Int,
    email: Schema.String,
    sendTime: Schema.String,
    emailError: ErrorText,
    sendTimeError: ErrorText,
    timezoneError: ErrorText,
    pickError: ErrorText,
    formError: ErrorText,
    status: Schema.Literals(["editing", "submitting", "succeeded"]),
  }),
  message: Message,
  restore: false,
}).make({
  init: () => ({
    selected: [],
    rejectedSelectionId: null,
    rejectionAttempt: 0,
    email: "",
    sendTime: String(sendTime.default),
    emailError: null,
    sendTimeError: null,
    timezoneError: null,
    pickError: null,
    formError: null,
    status: "editing",
  }),
  update: {
    ToggledSubject: ($, { subject }) => {
      const { selected, rejectionAttempt, rejectedSelectionId } = $.model;
      const next = toggleSubscriptionSelection(selected, subject);
      const attempt = rejectionAttempt + 1;
      if (next.length <= subjectCapacity) {
        return $.evolve({
          selected: next,
          pickError: null,
          rejectedSelectionId: null,
          rejectionAttempt: attempt,
        })
          .run(stopRejection)
          .send(ToastProvider, dismissToast(capacityToastId));
      }

      const repeat = rejectedSelectionId === subject.id;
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
            description: capacityHint,
            timeout: 2400,
          }),
        );
    },
    ReplayedRejection: ($, { id, attempt }) =>
      attempt === $.model.rejectionAttempt
        ? $.evolve({ rejectedSelectionId: id }).run(clearRejection)
        : $.model,
    ClearedRejection: ($) => $.evolve({ rejectedSelectionId: null }),
    EditedEmail: ($, { value }) => $.evolve({ email: value, emailError: null }),
    ChangedSendTime: ($, { value }) =>
      $.evolve({ sendTime: value, sendTimeError: null }),
    Submitted: ($) => {
      if ($.model.status !== "editing") return $.model;
      const [firstId, ...otherIds] = $.model.selected.map(
        (subject) => subject.id,
      );
      const email = decodeEmailAddress($.model.email);
      const sendAtSecondsLocal = Number($.model.sendTime);
      const validSendTime =
        $.model.sendTime !== "" && isValidSendTime(sendAtSecondsLocal);
      const validated = $.evolve({
        formError: null,
        timezoneError: null,
        pickError: firstId === undefined ? "Make at least one pick." : null,
        emailError: Result.isFailure(email)
          ? "Enter a valid email address."
          : null,
        sendTimeError: validSendTime ? null : "Choose a send time.",
      });

      if (firstId === undefined) return validated.run(FocusFirstPick.make({}));
      if (Result.isFailure(email)) return validated.run(focusEmail);
      if (!validSendTime) return validated.run(focusSendTime);

      const timezone = DateTime.zoneMakeNamed(
        detectTimezone() ?? defaultTimezone,
      );
      if (Option.isNone(timezone))
        return validated.evolve({ timezoneError: "Choose a valid timezone." });

      return validated.evolve({ status: "submitting" }).run(
        SubmitSignup.make({
          payload: {
            email: email.success,
            timezone: timezone.value,
            schedule: { _tag: "fixed_local_time", sendAtSecondsLocal },
            subjectIds: [firstId, ...otherIds],
          },
        }),
      );
    },
    Succeeded: ($) => $.evolve({ status: "succeeded" }).run(focusSuccess),
    Failed: ($, { error }) => $.evolve({ status: "editing", formError: error }),
  },
  view: (h, model) => {
    const succeeded = model.status === "succeeded";
    const submitting = model.status === "submitting";
    const count = String(model.selected.length);
    const capacity = String(subjectCapacity);

    return h.div
      .class("signup-root")
      .ref(rootRef)
      .children(
        SignupSuccess(h, !succeeded),
        h.props.subjects.length === 0
          ? h.p
              .class("form-error form-error-banner")
              .attr("role", "status")
              .children("Signup is temporarily unavailable. Check back soon.")
          : h.form
              .class("signup-form")
              .attrs({
                hidden: succeeded ? "" : undefined,
                novalidate: "",
              })
              .on("submit", Message.Submitted(), { preventDefault: "always" })
              .children(
                SubjectPicker(h, {
                  key: "subject-picker",
                  props: {
                    subjects: h.props.subjects,
                    selected: model.selected.map((subject) => subject.id),
                    ...exactOptional(
                      model.rejectedSelectionId ?? undefined,
                      (id) => ({ rejectedSelectionId: id }),
                    ),
                    errorId: "pick-error",
                  },
                  onEmit: { Toggled: Message.ToggledSubject },
                  slots: {
                    summary: h.div
                      .class("selection-summary")
                      .attrs({
                        role: "group",
                        "aria-label": "Your picks",
                      })
                      .children(
                        h.div.class("selection-summary-list").children(
                          model.selected.length === 0
                            ? h.span
                                .class("selection-summary-empty")
                                .children("No picks yet")
                            : model.selected.map((subject) => {
                                const label = `Remove ${subject.details.display}`;
                                return h.button
                                  .key(subject.id)
                                  .class("selection-summary-pick")
                                  .attrs({
                                    type: "button",
                                    title: label,
                                    "aria-label": label,
                                  })
                                  .on(
                                    "click",
                                    Message.ToggledSubject({ subject }),
                                  )
                                  .children(
                                    h.span
                                      .class("selection-summary-logo")
                                      .attr("aria-hidden", "true")
                                      .children(
                                        getSubjectLogo(subject.details),
                                      ),
                                    h.strong
                                      .attr("aria-hidden", "true")
                                      .children(
                                        getSubjectAbbreviation(subject.details),
                                      ),
                                    h.span
                                      .class("selection-summary-remove")
                                      .attr("aria-hidden", "true")
                                      .children("×"),
                                  );
                              }),
                        ),
                        h.span
                          .class("form-label selection-summary-count")
                          .attrs({
                            "aria-live": "polite",
                            "aria-label": `${count} of ${capacity} picks selected`,
                          })
                          .children(`${count}/${capacity}`),
                      ),
                  },
                }),
                h.p
                  .class("form-error")
                  .attrs({
                    id: "pick-error",
                    role: "alert",
                    hidden: model.pickError === null ? "" : undefined,
                  })
                  .children(model.pickError ?? ""),
                h.fieldset.class("form-section").children(
                  h.legend.class("visually-hidden").children("Delivery"),
                  h.div.class("form-fields").children(
                    h.div.class("form-field").children(
                      h.label
                        .class("form-label")
                        .attr("for", "signup-email")
                        .children("Email"),
                      h.input
                        .class("form-input")
                        .ref(emailRef)
                        .attrs({
                          id: "signup-email",
                          type: "email",
                          name: "email",
                          autocomplete: "email",
                          placeholder: "you@example.com",
                          required: "",
                          "aria-describedby": "signup-email-error",
                          "aria-invalid":
                            model.emailError === null ? undefined : "true",
                        })
                        .value(model.email)
                        .on("input", ({ value }) =>
                          Message.EditedEmail({ value }),
                        ),
                      h.span
                        .class("form-error")
                        .attrs({
                          id: "signup-email-error",
                          role: "alert",
                          hidden: model.emailError === null ? "" : undefined,
                        })
                        .children(model.emailError ?? ""),
                    ),
                    h.div.class("form-field").children(
                      h.label
                        .class("form-label")
                        .attr("for", "signup-send-time")
                        .children("Send time"),
                      h.select
                        .class("form-input")
                        .ref(sendTimeRef)
                        .attrs({
                          id: "signup-send-time",
                          name: "sendTime",
                          required: "",
                          "aria-describedby": "signup-send-time-error",
                          "aria-invalid":
                            model.sendTimeError === null ? undefined : "true",
                        })
                        .value(model.sendTime)
                        .on("change", ({ value }) =>
                          Message.ChangedSendTime({ value }),
                        )
                        .children(
                          sendTimeIntervals.map((interval) => {
                            const value = String(interval.value);
                            return h.option
                              .key(value)
                              .attr("value", value)
                              .children(interval.label);
                          }),
                        ),
                      h.span
                        .class("form-error")
                        .attrs({
                          id: "signup-send-time-error",
                          role: "alert",
                          hidden: model.sendTimeError === null ? "" : undefined,
                        })
                        .children(model.sendTimeError ?? ""),
                    ),
                  ),
                  h.p
                    .class("form-error")
                    .attrs({
                      role: "alert",
                      hidden: model.timezoneError === null ? "" : undefined,
                    })
                    .children(model.timezoneError ?? ""),
                ),
                h.div.class("form-submit-row").children(
                  h.button
                    .class("btn btn-primary")
                    .attr("type", "submit")
                    .disabled(submitting)
                    .children(submitting ? "Signing up..." : "Sign up"),
                ),
                h.p
                  .class("form-error form-error-banner")
                  .attrs({
                    role: "alert",
                    hidden: model.formError === null ? "" : undefined,
                  })
                  .children(model.formError ?? ""),
              ),
      );
  },
});
