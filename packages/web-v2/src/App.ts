import { Schema } from "effect";
import { Router, UiSchema, type Component } from "effect/ui";
import { Html } from "effect/ui/html";

import { SessionProvider } from "./lib/auth/session.js";
import { AppRoute } from "./lib/routes.js";
import { Home } from "./pages/Home.js";
import { Landing } from "./pages/Landing.js";
import { NotFound } from "./pages/NotFound.js";
import { AppShell } from "./ui/AppShell.js";
import { Toast } from "./ui/Toast.js";

const AppMessage = UiSchema.TaggedEnum({
  ChangedRoute: { route: AppRoute },
});

const landingHref = AppRoute.print(AppRoute.Landing({ search: {} }));

const RoutePlaceholder = Html.component({
  name: "RoutePlaceholder",
  props: Schema.Struct({ title: Schema.String, note: Schema.String }),
  model: Schema.Struct({}),
  message: Schema.Never,
  restore: false,
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    AppShell(h, {
      headerActions: [{ href: landingHref, label: "Home" }],
      children: h.section
        .class("unsubscribe")
        .children(
          h.div
            .class("unsubscribe-confirm")
            .children(
              h.h1.class("unsubscribe-title").children(h.props.title),
              h.p.class("unsubscribe-copy").children(h.props.note),
              h.a
                .class("btn btn-secondary")
                .attr("href", landingHref)
                .children("Back home"),
            ),
        ),
    }),
});

export const App = Html.component({
  name: "App",
  props: Schema.Struct({ route: AppRoute }),
  model: Schema.Struct({ route: AppRoute }),
  message: AppMessage,
  restore: false,
}).make({
  init: ($) => ({ route: $.props.route }),
  update: {
    ChangedRoute: ($, { route }) => $.evolve({ route }),
  },
  subscriptions: ({ model }) => [
    Router.subscription(AppRoute, model.route, (route) =>
      AppMessage.ChangedRoute({ route }),
    ),
  ],
  view: (h, { route }) => {
    const key = AppRoute.printPath(route);
    return SessionProvider(h, {
      key: "session",
      view: (session) =>
        Toast<
          typeof AppMessage.Type,
          Component.Requirements<
            | typeof Landing
            | typeof Home
            | typeof RoutePlaceholder
            | typeof NotFound
          >
        >(h, () =>
          AppRoute.match(route, {
            Landing: (landingRoute) =>
              Landing(h, {
                key,
                props: { route: landingRoute, sessionStatus: session.status },
              }),
            Home: (homeRoute) => Home(h, { key, props: { route: homeRoute } }),
            Feedback: () =>
              RoutePlaceholder(h, {
                key,
                props: {
                  title: "Feedback",
                  note: "Feedback lands in PR 5.",
                },
              }),
            Unsubscribe: () =>
              RoutePlaceholder(h, {
                key,
                props: {
                  title: "Unsubscribe",
                  note: "Unsubscribe lands in PR 5.",
                },
              }),
            UnsubscribeViaToken: () =>
              RoutePlaceholder(h, {
                key,
                props: {
                  title: "Unsubscribe",
                  note: "Unsubscribe token flow lands in PR 5.",
                },
              }),
            NotFound: () => NotFound(h, { key }),
          }),
        ),
    });
  },
});
