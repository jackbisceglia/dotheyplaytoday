import { FeedbackRateLimited } from "@dtpt/core/contracts/feedback";
import {
  FeedbackRequestMaxLength,
  FeedbackType,
} from "@dtpt/core/modules/feedback/schema";
import { Effect, Schema } from "effect";
import { HttpClient } from "effect/http";
import { Command, Component, UiSchema } from "effect/ui";
import { Html, HtmlCommand } from "effect/ui/html";

import { withApiClient } from "../../lib/api.js";

const SubmitFeedbackError = Schema.Literals([
  "FeedbackRateLimited",
  "FeedbackSubmitFailed",
]);
const isFeedbackRateLimited = Schema.is(FeedbackRateLimited);

export class SubmitFeedback extends Command.Service<SubmitFeedback>()(
  "SubmitFeedback",
  {
    args: { type: FeedbackType, request: Schema.String },
    success: Schema.Void,
    error: SubmitFeedbackError,
  },
) {
  static readonly layer = this.toLayer(
    Effect.map(
      HttpClient.HttpClient,
      (transport) =>
        ({ type, request }) =>
          withApiClient((client) =>
            client.feedback.submit({ payload: { type, request } }),
          ).pipe(
            Effect.provideService(HttpClient.HttpClient, transport),
            Effect.mapError((error): typeof SubmitFeedbackError.Type =>
              isFeedbackRateLimited(error)
                ? "FeedbackRateLimited"
                : "FeedbackSubmitFailed",
            ),
          ),
    ),
  );
}

const Message = UiSchema.TaggedEnum({
  ChangedType: { value: Schema.String },
  EditedRequest: { value: Schema.String },
  Submitted: {},
  Succeeded: {},
  Failed: { error: SubmitFeedbackError },
  ClickedSendAnother: {},
});

const requestRef = Html.ref("feedbackRequest", "textarea");
const successTitleRef = Html.ref("feedbackSuccessTitle", "h2");
const focusRequest = HtmlCommand.focus(requestRef, () => Component.noop);
const focusSuccess = HtmlCommand.focus(successTitleRef, () => Component.noop);
const isFeedbackType = Schema.is(FeedbackType);

export const FeedbackForm = Html.component({
  name: "FeedbackForm",
  model: Schema.Struct({
    type: FeedbackType,
    request: Schema.String,
    requestError: Schema.NullOr(Schema.String),
    formError: Schema.NullOr(SubmitFeedbackError),
    status: Schema.Literals(["editing", "submitting", "succeeded"]),
  }),
  message: Message,
  restore: false,
}).make({
  init: () => ({
    type: "new_subject",
    request: "",
    requestError: null,
    formError: null,
    status: "editing",
  }),
  update: {
    ChangedType: ($, { value }) =>
      isFeedbackType(value) ? $.evolve({ type: value }) : $.model,
    EditedRequest: ($, { value }) =>
      $.evolve({ request: value, requestError: null }),
    Submitted: ($) => {
      if ($.model.status !== "editing") return $.model;
      const request = $.model.request.trim();
      if (request.length === 0) {
        return $.evolve({
          requestError: "Tell us what you have in mind.",
          formError: null,
        }).run(focusRequest);
      }
      return $.evolve({ formError: null, status: "submitting" }).run(
        SubmitFeedback.make({ type: $.model.type, request }).pipe(
          Command.match({
            onSuccess: () => Message.Succeeded(),
            onFailure: (error) => Message.Failed({ error }),
          }),
        ),
      );
    },
    Succeeded: ($) => $.evolve({ status: "succeeded" }).run(focusSuccess),
    Failed: ($, { error }) => $.evolve({ status: "editing", formError: error }),
    ClickedSendAnother: ($) =>
      $.evolve({
        request: "",
        requestError: null,
        formError: null,
        status: "editing",
      }).run(focusRequest),
  },
  view: (h, model) => {
    const submitting = model.status === "submitting";
    const formError =
      model.formError === "FeedbackRateLimited"
        ? "Too many requests. Wait a minute and try again."
        : "Something went wrong on our end. Your request is still here; try submitting again.";

    return h.section.class("feedback-page").children(
      h.div
        .class("feedback-heading")
        .children(
          h.h1
            .class("feedback-title")
            .children(
              h.span.class("feedback-title-line").children("What should we"),
              h.span
                .class("feedback-title-line")
                .children(
                  "add ",
                  h.em("next"),
                  h.span.class("feedback-title-mark").children("?"),
                ),
            ),
          h.p
            .class("feedback-copy")
            .children(
              "Request a league, team, or sport, or let us know if something is not working.",
            ),
        ),
      model.status === "succeeded"
        ? h.div.class("signup-success feedback-success").children(
            h.span
              .class("signup-success-mark")
              .attr("aria-hidden", "true")
              .children(
                h.svg
                  .class("signup-success-check")
                  .attrs({
                    viewBox: "0 0 24 24",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                  })
                  .children(
                    h.path.attrs({
                      d: "M5 12.5L9.5 17L19 7.5",
                      stroke: "currentColor",
                      "stroke-width": "3.2",
                      "stroke-linecap": "square",
                      "stroke-linejoin": "miter",
                    }),
                  ),
              ),
            h.h2
              .class("signup-success-title")
              .attr("tabindex", "-1")
              .ref(successTitleRef)
              .children("Request received"),
            h.p
              .class("signup-success-copy")
              .children("Thanks for helping us decide what to build next."),
            h.button
              .class("btn btn-secondary")
              .attr("type", "button")
              .on("click", Message.ClickedSendAnother())
              .children("Send another"),
          )
        : h.form
            .class("feedback-form")
            .attr("novalidate", "")
            .on("submit", Message.Submitted(), { preventDefault: "always" })
            .children(
              h.div.class("form-field").children(
                h.label
                  .class("form-label")
                  .attr("for", "feedback-type")
                  .children("Type"),
                h.select
                  .class("form-input")
                  .attrs({ id: "feedback-type", name: "type" })
                  .value(model.type)
                  .on("change", ({ value }) => Message.ChangedType({ value }))
                  .children(
                    h.option
                      .attr("value", "new_subject")
                      .children("New league, team, or sport"),
                    h.option
                      .attr("value", "general")
                      .children("General feedback or support"),
                  ),
              ),
              h.div.class("form-field").children(
                h.div.class("feedback-request-label").children(
                  h.label
                    .class("form-label")
                    .attr("for", "feedback-request")
                    .children("Request"),
                  h.span
                    .class("feedback-count")
                    .attr("aria-live", "polite")
                    .children(
                      `${String(model.request.length)} / ${String(FeedbackRequestMaxLength)}`,
                    ),
                ),
                h.textarea
                  .class("form-input feedback-request")
                  .ref(requestRef)
                  .attrs({
                    id: "feedback-request",
                    name: "request",
                    maxlength: String(FeedbackRequestMaxLength),
                    placeholder: "Tell us what you have in mind...",
                    required: "",
                    "aria-describedby": "feedback-request-error",
                    "aria-invalid":
                      model.requestError === null ? undefined : "true",
                  })
                  .value(model.request)
                  .on("input", ({ value }) => Message.EditedRequest({ value })),
                h.span
                  .class("form-error")
                  .attrs({
                    id: "feedback-request-error",
                    role: "alert",
                    hidden: model.requestError === null ? "" : undefined,
                  })
                  .children(model.requestError ?? ""),
              ),
              h.button
                .class("btn btn-primary feedback-submit")
                .attr("type", "submit")
                .disabled(submitting)
                .children(submitting ? "Sending..." : "Send request"),
              h.p
                .class("form-error form-error-banner")
                .attrs({
                  role: "alert",
                  hidden: model.formError === null ? "" : undefined,
                })
                .children(model.formError === null ? "" : formError),
            ),
    );
  },
});
