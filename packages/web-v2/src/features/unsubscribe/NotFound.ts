import type { Html } from "effect/ui/html";

import { AppRoute } from "../../lib/routes.js";

const landingHref = AppRoute.print(AppRoute.Landing({ search: {} }));

export const UnsubscribeNotFound = <Msg>(h: Html.H<Msg>) =>
  h.section
    .class("unsubscribe")
    .children(
      h.div
        .class("unsubscribe-confirm")
        .children(
          h.h1
            .class("unsubscribe-title")
            .children("This link", h.br, h.em("can't be used.")),
          h.p
            .class("unsubscribe-copy")
            .children(
              "This unsubscribe link is invalid or expired. Grab a fresh one from a dotheyplaytoday email to stop future messages.",
            ),
          h.a
            .class("btn btn-secondary")
            .attr("href", landingHref)
            .children("Back home"),
        ),
    );
