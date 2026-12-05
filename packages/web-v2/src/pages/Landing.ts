import { Schema, Stream } from "effect";
import { AsyncResult } from "effect/reactivity";
import {
  Command,
  type Component,
  Router,
  Subscription,
  UiSchema,
  View,
} from "effect/ui";
import { Html } from "effect/ui/html";

import { Login } from "../features/auth/Login.js";
import { SignupForm } from "../features/signup/SignupForm.js";
import { SessionValue } from "../lib/auth/session.js";
import { pageHead } from "../lib/metadata.js";
import { GetSubjects, RetrySubjects } from "../lib/queries/subjects.js";
import { AppNavigation, AppRoute } from "../lib/routes.js";
import { AppShell } from "../ui/AppShell.js";
import { Ticker } from "../ui/Ticker.js";

const description =
  "Game-day emails for your teams. Pick your team, pick a time, and get an update on game day.";

const LandingRoute = AppRoute.subset(["Landing"]);
const SessionStatusSchema = SessionValue.fields.status;

const Message = UiSchema.TaggedEnum({
  ObservedSession: { status: SessionStatusSchema },
  ClosedLogin: {},
  SignedInFromLogin: { confirmation: Schema.Boolean },
  ClickedRetrySubjects: {},
});

const landingHref = AppRoute.print(AppRoute.Landing({ search: {} }));
const loginHref = AppRoute.print(
  AppRoute.Landing({ search: { modal: "login" } }),
);

export const Landing = Html.component({
  name: "Landing",
  props: Schema.Struct({
    route: LandingRoute,
    sessionStatus: SessionStatusSchema,
  }),
  model: Schema.Struct({
    lastSessionStatus: SessionStatusSchema,
  }),
  message: Message,
  queries: {
    subjects: { query: GetSubjects, args: () => ({}) },
  },
  restore: false,
}).make({
  init: ($) => ({
    lastSessionStatus: $.props.sessionStatus,
  }),
  head: () => pageHead("dotheyplaytoday", description),
  subscriptions: ({ model, props }) => [
    props.sessionStatus !== model.lastSessionStatus &&
      Subscription.make(
        "Landing/session-sync",
        Stream.make(Message.ObservedSession({ status: props.sessionStatus })),
      ),
  ],
  update: {
    ObservedSession: ($, { status }) => {
      const prev = $.model.lastSessionStatus;
      const next = $.evolve({ lastSessionStatus: status });
      if (status !== "authenticated") return next;
      // If the user transitioned unauthenticated -> authenticated while the
      // login modal is open, let Login's SignedIn({ confirmation }) drive the
      // redirect so ?confirmation=1 is never lost to Better Auth's listener order.
      if (
        prev === "unauthenticated" &&
        $.props.route.search.modal === "login"
      ) {
        return next;
      }
      const confirmation = $.props.route.search.confirmation;
      return next.run(
        AppNavigation.Home.replace({
          search: confirmation === "1" ? { confirmation: "1" } : {},
        }).pipe(Command.asNoop),
      );
    },
    ClosedLogin: ($) =>
      $.run(
        Router.patchSearch(
          AppRoute,
          $.props.route,
          { modal: undefined },
          { history: "replace" },
        ).pipe(Command.asNoop),
      ),
    SignedInFromLogin: ($, { confirmation }) =>
      $.run(
        AppNavigation.Home.replace({
          search: confirmation ? { confirmation: "1" } : {},
        }).pipe(Command.asNoop),
      ),
    ClickedRetrySubjects: ($) =>
      $.run(RetrySubjects.make().pipe(Command.asNoop)),
  },
  view: (h) => {
    const isModalOpen = h.props.route.search.modal === "login";
    if (h.props.sessionStatus === "authenticated" && !isModalOpen) {
      return View.text("");
    }

    return AppShell<
      typeof Message.Type,
      Component.Requirements<typeof Login | typeof SignupForm>
    >(h, {
      headerActions: [
        { href: loginHref, label: "Log in", variant: "quiet" },
        { href: "#signup", label: "Sign up", variant: "solid" },
      ],
      children: [
        Login(h, {
          key: "login-modal",
          props: { open: isModalOpen },
          onEmit: {
            Closed: () => Message.ClosedLogin(),
            SignedIn: ({ confirmation }) =>
              Message.SignedInFromLogin({ confirmation }),
          },
        }),
        h.section
          .class("hero")
          .children(
            h.h1
              .class("hero-headline")
              .children(
                "Your team plays",
                h.br,
                h.em("tonight."),
                h.br,
                "Now you know.",
              ),
            h.p
              .class("hero-copy")
              .children(
                "Pick your team, pick a time, and get an update on game day.",
              ),
            h.div
              .class("hero-actions")
              .children(
                h.a
                  .class("btn btn-primary")
                  .attr("href", "#signup")
                  .children("Get game-day updates"),
              ),
          ),
        Ticker(h),
        h.section
          .class("signup")
          .attr("id", "signup")
          .children(
            h.div
              .class("signup-header")
              .children(
                h.h2.class("signup-title").children("Get on the roster"),
              ),
            AsyncResult.match(h.queries.subjects, {
              onInitial: () =>
                h.p.attr("role", "status").children("Loading teams…"),
              onFailure: () =>
                h.p
                  .class("form-error")
                  .attr("role", "alert")
                  .children(
                    "We couldn't load the team list. ",
                    h.button
                      .class("btn btn-secondary")
                      .attr("type", "button")
                      .on("click", Message.ClickedRetrySubjects())
                      .children("Try again"),
                  ),
              onSuccess: ({ value }) =>
                SignupForm(h, {
                  key: "signup-form",
                  props: { subjects: value },
                }),
            }),
          ),
      ],
    });
  },
});

export { landingHref };
