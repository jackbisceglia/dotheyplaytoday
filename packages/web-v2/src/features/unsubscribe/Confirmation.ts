import {
  UnsubscribeRateLimited,
  UnsubscribeRequest,
} from "@dtpt/core/contracts/user";
import { exactOptional } from "@dtpt/core/lib/utils";
import { Effect, Schema } from "effect";
import { HttpClient } from "effect/http";
import { Command, Component, UiSchema } from "effect/ui";
import { Html, HtmlCommand } from "effect/ui/html";

import { withApiClient } from "../../lib/api.js";
import { AuthClient } from "../../lib/auth/client.js";
import { SessionProvider } from "../../lib/auth/session.js";
import { AppRoute } from "../../lib/routes.js";

const SubmitUnsubscribeError = Schema.Literals([
  "UnsubscribeRateLimited",
  "UnsubscribeFailed",
]);
const isUnsubscribeRateLimited = Schema.is(UnsubscribeRateLimited);

export class SubmitUnsubscribe extends Command.Service<SubmitUnsubscribe>()(
  "SubmitUnsubscribe",
  {
    args: UnsubscribeRequest.fields,
    success: Schema.Void,
    error: SubmitUnsubscribeError,
  },
) {
  static readonly layer = this.toLayer(
    Effect.gen(function* () {
      const transport = yield* HttpClient.HttpClient;
      const auth = yield* AuthClient;
      return ({ token }: typeof UnsubscribeRequest.Type) =>
        withApiClient((client) =>
          client.user.unsubscribe({
            payload: exactOptional(token, (token) => ({ token })),
          }),
        ).pipe(
          Effect.provideService(HttpClient.HttpClient, transport),
          Effect.mapError((error): typeof SubmitUnsubscribeError.Type =>
            isUnsubscribeRateLimited(error)
              ? "UnsubscribeRateLimited"
              : "UnsubscribeFailed",
          ),
          Effect.andThen(
            Effect.tryPromise(() => auth.signOut()).pipe(Effect.ignore),
          ),
        );
    }),
  );
}

const Message = UiSchema.TaggedEnum({
  Submitted: {},
  Succeeded: {},
  Failed: { error: SubmitUnsubscribeError },
});

const landingHref = AppRoute.print(AppRoute.Landing({ search: {} }));
const successTitleRef = Html.ref("unsubscribeSuccessTitle", "h2");
const focusSuccess = HtmlCommand.focus(successTitleRef, () => Component.noop);

export const UnsubscribeConfirmation = Html.component({
  name: "UnsubscribeConfirmation",
  props: UnsubscribeRequest,
  model: Schema.Struct({
    formError: Schema.NullOr(SubmitUnsubscribeError),
    status: Schema.Literals(["confirming", "submitting", "succeeded"]),
  }),
  message: Message,
  restore: false,
}).make({
  init: () => ({ formError: null, status: "confirming" }),
  update: {
    Submitted: ($) =>
      $.model.status === "confirming"
        ? $.evolve({ formError: null, status: "submitting" }).run(
            SubmitUnsubscribe.make(
              exactOptional($.props.token, (token) => ({ token })),
            ).pipe(
              Command.match({
                onSuccess: () => Message.Succeeded(),
                onFailure: (error) => Message.Failed({ error }),
              }),
            ),
          )
        : $.model,
    Succeeded: ($) =>
      $.evolve({ status: "succeeded" })
        .send(SessionProvider, { _tag: "ClearSession" })
        .run(focusSuccess),
    Failed: ($, { error }) =>
      $.evolve({ formError: error, status: "confirming" }),
  },
  view: (h, model) => {
    const succeeded = model.status === "succeeded";
    const submitting = model.status === "submitting";
    const formError =
      model.formError === "UnsubscribeRateLimited"
        ? "Too many unsubscribe attempts. Wait a minute and try again."
        : "We couldn't finish that request. Wait a moment and try again.";

    return h.section.class("unsubscribe").children(
      h.div
        .class("unsubscribe-confirm")
        .attr("hidden", succeeded ? "" : undefined)
        .children(
          h.h1
            .class("unsubscribe-title")
            .children("Take yourself", h.br, h.em("off the roster.")),
          h.div
            .class("unsubscribe-copy-group")
            .children(
              h.p
                .class("unsubscribe-copy")
                .children(
                  "This stops every dotheyplaytoday email for this address.",
                ),
              h.p
                .class("unsubscribe-copy")
                .children("Sign up again any time with a fresh set of teams."),
            ),
          h.form
            .class("unsubscribe-actions")
            .on("submit", Message.Submitted(), { preventDefault: "always" })
            .children(
              h.button
                .class("btn btn-primary")
                .attr("type", "submit")
                .disabled(submitting)
                .children(submitting ? "Stopping..." : "Stop receiving emails"),
            ),
          h.p
            .class("form-error unsubscribe-error")
            .attrs({
              role: "alert",
              hidden: model.formError === null ? "" : undefined,
            })
            .children(model.formError === null ? "" : formError),
        ),
      h.div
        .class("unsubscribe-success")
        .attrs({
          role: "status",
          "aria-atomic": "true",
          hidden: succeeded ? undefined : "",
        })
        .children(
          h.p
            .class("unsubscribe-success-mark")
            .attr("aria-hidden", "true")
            .children("✓"),
          h.h2
            .class("unsubscribe-title")
            .attr("tabindex", "-1")
            .ref(successTitleRef)
            .children("You're off", h.br, h.em("the roster.")),
          h.p
            .class("unsubscribe-copy")
            .children(
              "We processed this unsubscribe. If you've already used the link, nothing changes.",
            ),
          h.a
            .class("btn btn-secondary")
            .attr("href", landingHref)
            .children("Back home"),
        ),
    );
  },
});
