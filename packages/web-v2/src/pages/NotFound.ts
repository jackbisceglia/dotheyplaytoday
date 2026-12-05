import { Schema } from "effect";
import { Html } from "effect/ui/html";

import { pageHead } from "../lib/metadata.js";
import { AppRoute } from "../lib/routes.js";
import { AppShell } from "../ui/AppShell.js";

const landingHref = AppRoute.print(AppRoute.Landing({ search: {} }));

export const NotFound = Html.component({
  name: "NotFound",
  model: Schema.Struct({}),
  message: Schema.Never,
  restore: false,
}).make({
  init: () => ({}),
  head: () =>
    pageHead(
      "Not found | dotheyplaytoday",
      "The requested page was not found.",
    ),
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
              h.h1
                .class("unsubscribe-title")
                .children("This page", h.br, h.em("can't be found.")),
              h.p
                .class("unsubscribe-copy")
                .children(
                  "The page you requested doesn't exist. Head home to pick your teams.",
                ),
              h.a
                .class("btn btn-secondary")
                .attr("href", landingHref)
                .children("Back home"),
            ),
        ),
    }),
});
