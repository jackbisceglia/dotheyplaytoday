import { Effect, Schema, Stream } from "effect";
import { Command, Subscription, UiSchema, View } from "effect/ui";
import { Html } from "effect/ui/html";

import { SessionProvider, SessionValue } from "../../lib/auth/session.js";
import { AppNavigation } from "../../lib/routes.js";
import { Splash } from "../../ui/Splash.js";

const Message = UiSchema.TaggedEnum({
  CheckSession: {},
  ShowSplash: {},
  HoldFinished: {},
  Retry: {},
});

const initialCheck = Subscription.make(
  "shell/session",
  Stream.make(Message.CheckSession()),
);
const delaySplash = Subscription.make(
  "shell/delay",
  Stream.fromEffect(Effect.as(Effect.sleep(200), Message.ShowSplash())),
);
const minimumHold = Subscription.make(
  "shell/hold",
  Stream.fromEffect(Effect.as(Effect.sleep(400), Message.HoldFinished())),
);

export const AuthenticatedShell = Html.component({
  name: "AuthenticatedShell",
  reads: {
    session: { owner: SessionProvider, onChange: () => Message.CheckSession() },
  },
  slots: ["children"],
  model: Schema.Struct({
    status: SessionValue.fields.status,
    splash: Schema.Literals(["hidden", "holding", "shown"]),
  }),
  message: Message,
  restore: false,
}).make({
  init: () => ({ status: "pending", splash: "hidden" }),
  subscriptions: ({ model }) => [
    initialCheck,
    model.status === "pending" && model.splash === "hidden" && delaySplash,
    model.splash === "holding" && minimumHold,
  ],
  update: {
    CheckSession: ($) => {
      const status = $.reads.session.status;
      if (status === $.model.status) return $.model;
      const next = $.evolve({
        status,
        splash:
          status === "unavailable" ||
          (status !== "pending" && $.model.splash === "shown")
            ? "hidden"
            : $.model.splash,
      });
      return status === "unauthenticated"
        ? next.run(
            AppNavigation.Landing.replace({ search: {} }).pipe(Command.asNoop),
          )
        : next;
    },
    ShowSplash: ($) =>
      $.reads.session.status === "pending"
        ? $.evolve({ splash: "holding" })
        : $.model,
    HoldFinished: ($) =>
      $.evolve({
        splash: $.reads.session.status === "pending" ? "shown" : "hidden",
      }),
    Retry: ($) => $.send(SessionProvider, { _tag: "RefetchSession" }),
  },
  view: (h, model) => {
    const status = h.reads.session.status;
    if (status === "unavailable") {
      return h.main
        .class("splash")
        .attr("role", "alert")
        .children(
          h.p
            .class("form-error")
            .children(
              "We couldn't check your session. ",
              h.button
                .class("btn btn-secondary")
                .attr("type", "button")
                .on("click", Message.Retry())
                .children("Try again"),
            ),
        );
    }
    if (model.splash !== "hidden") return Splash(h);
    // The server's SessionProvider starts pending. Only placing this outlet
    // mounts its readers and starts their private queries.
    return status === "authenticated" ? h.slots.children : View.text("");
  },
});
