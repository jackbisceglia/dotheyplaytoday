import { Schema } from "effect";
import { Route, Router } from "effect/ui";

export const AppRoute = Route.union({
  Landing: Route.make("/", {
    search: {
      modal: Schema.optional(Schema.Literal("login")),
      confirmation: Schema.optional(Schema.Literal("1")),
    },
  }),
  Home: Route.make("/home", {
    search: {
      confirmation: Schema.optional(Schema.Literal("1")),
      team: Schema.optional(Schema.String),
    },
  }),
  Feedback: Route.make("/feedback"),
  Unsubscribe: Route.make("/unsubscribe"),
  UnsubscribeViaToken: Route.make("/unsubscribe/:token", {
    params: { token: Schema.String },
  }),
  NotFound: Route.make("/*"),
});

export const HomeRoute = AppRoute.subset(["Home"]);

export const AppNavigation = Router.navigable(AppRoute);
export type AppRouteValue = typeof AppRoute.Type;
