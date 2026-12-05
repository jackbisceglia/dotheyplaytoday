import { Schema } from "effect";
import { Router, UiSchema, type Component } from "effect/ui";
import { Html } from "effect/ui/html";

import { SessionProvider } from "./lib/auth/session.js";
import { AppRoute } from "./lib/routes.js";
import { Feedback } from "./pages/Feedback.js";
import { Home } from "./pages/Home.js";
import { Landing } from "./pages/Landing.js";
import { NotFound } from "./pages/NotFound.js";
import { Unsubscribe } from "./pages/Unsubscribe.js";
import { Toast } from "./ui/Toast.js";

const AppMessage = UiSchema.TaggedEnum({
  ChangedRoute: { route: AppRoute },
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
            | typeof Feedback
            | typeof Unsubscribe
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
            Feedback: () => Feedback(h, { key }),
            Unsubscribe: () => Unsubscribe(h, { key, props: {} }),
            UnsubscribeViaToken: ({ params: { token } }) =>
              Unsubscribe(h, { key, props: { token } }),
            NotFound: () => NotFound(h, { key }),
          }),
        ),
    });
  },
});
