import { Schema } from "effect";
import { Html } from "effect/ui/html";

import { FeedbackForm } from "../features/feedback/FeedbackForm.js";
import { pageHead } from "../lib/metadata.js";
import { AppRoute } from "../lib/routes.js";
import { AppShell } from "../ui/AppShell.js";

const landingHref = AppRoute.print(AppRoute.Landing({ search: {} }));

export const Feedback = Html.component({
  name: "Feedback",
  model: Schema.Struct({}),
  message: Schema.Never,
  restore: false,
}).make({
  init: () => ({}),
  head: () =>
    pageHead(
      "Feedback | dotheyplaytoday",
      "Request a league, team, or sport, or send general feedback.",
    ),
  update: ($) => $.model,
  view: (h) =>
    AppShell(h, {
      headerActions: [{ href: landingHref, label: "Home" }],
      children: FeedbackForm(h, { key: "feedback-form" }),
    }),
});
