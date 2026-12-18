import { Effect, Schema } from "effect";
import { Command, type Component, Router, UiSchema } from "effect/ui";
import { Html } from "effect/ui/html";

import { AuthenticatedShell } from "../features/auth/AuthenticatedShell.js";
import { Dashboard } from "../features/dashboard/Dashboard.js";
import { AuthClient } from "../lib/auth/client.js";
import { SessionProvider } from "../lib/auth/session.js";
import { pageHead } from "../lib/metadata.js";
import { AppNavigation, AppRoute, HomeRoute } from "../lib/routes.js";
import { AppShell } from "../ui/AppShell.js";
import { dismissToast, showToast, ToastProvider } from "../ui/Toast.js";

const signOutErrorToastId = "sign-out-error";

export class SignOut extends Command.Service<SignOut>()("SignOut", {
  success: Schema.Void,
  error: Schema.Literal("SignOutFailed"),
}) {
  static readonly layer = this.toLayer(
    Effect.map(
      AuthClient,
      (auth) => () =>
        Effect.tryPromise({
          try: () => auth.signOut(),
          catch: () => "SignOutFailed" as const,
        }).pipe(
          Effect.flatMap(({ error }) =>
            error ? Effect.fail("SignOutFailed" as const) : Effect.void,
          ),
        ),
    ),
  );
}

const Message = UiSchema.TaggedEnum({
  DismissedConfirmation: {},
  ClickedSignOut: {},
  SignedOut: {},
  SignOutFailed: {},
});

export const Home = Html.component({
  name: "Home",
  props: Schema.Struct({ route: HomeRoute }),
  model: Schema.Struct({ signingOut: Schema.Boolean }),
  message: Message,
  restore: false,
}).make({
  init: () => ({ signingOut: false }),
  head: () =>
    pageHead("Home | dotheyplaytoday", "Your game-day subscriptions."),
  update: {
    DismissedConfirmation: ($) =>
      $.run(
        Router.patchSearch(
          AppRoute,
          $.props.route,
          { confirmation: undefined },
          { history: "replace" },
        ).pipe(Command.asNoop),
      ),
    ClickedSignOut: ($) =>
      $.model.signingOut
        ? $.model
        : $.evolve({ signingOut: true })
            .send(ToastProvider, dismissToast(signOutErrorToastId))
            .run(
              SignOut.make().pipe(
                Command.match({
                  onSuccess: () => Message.SignedOut(),
                  onFailure: () => Message.SignOutFailed(),
                }),
              ),
            ),
    SignedOut: ($) =>
      $.send(SessionProvider, { _tag: "ClearSession" }).run(
        AppNavigation.Landing.replace({ search: {} }).pipe(Command.asNoop),
      ),
    SignOutFailed: ($) =>
      $.evolve({ signingOut: false }).send(
        ToastProvider,
        showToast({
          id: signOutErrorToastId,
          description: "We couldn't sign you out. Try again.",
          type: "error",
        }),
      ),
  },
  view: (h) => {
    const { route } = h.props;
    return AuthenticatedShell(h, {
      key: "auth-shell",
      slots: {
        children: AppShell<
          typeof Message.Type,
          Component.Requirements<typeof Dashboard>
        >(h, {
          headerActions: [
            {
              label: "Sign out",
              variant: "link",
              onClick: Message.ClickedSignOut(),
            },
          ],
          unsubscribeHref: AppRoute.print(AppRoute.Unsubscribe()),
          children: [
            route.search.confirmation === "1" &&
              h.aside
                .class("confirmation-alert")
                .attr("role", "alert")
                .children(
                  h.span("Your email is confirmed. You're on the roster."),
                  h.button
                    .attrs({
                      type: "button",
                      "aria-label": "Dismiss confirmation",
                    })
                    .on("click", Message.DismissedConfirmation())
                    .children("×"),
                ),
            Dashboard(h, { key: "dashboard", props: { route } }),
          ],
        }),
      },
    });
  },
});
