import { Schema } from "effect";
import { Component, UiSchema, View } from "effect/ui";
import { Html, HtmlCommand } from "effect/ui/html";

import { SessionProvider } from "../lib/auth/session.js";
import { AppRoute } from "../lib/routes.js";
import { BrandMark } from "./BrandMark.js";

const mainRef = Html.ref("appShellMain", "main");
const focusMain = HtmlCommand.focus(mainRef, () => Component.noop);

export type HeaderAction<Msg> = {
  readonly label: string;
  readonly variant?: "quiet" | "solid" | "link" | undefined;
} & (
  | { readonly href: string; readonly onClick?: never }
  | { readonly href?: never; readonly onClick: Msg }
);

function headerActionClass(variant: "quiet" | "solid" | "link" | undefined) {
  return variant ? `header-cta header-cta-${variant}` : "header-cta";
}

const DevCatalogNoticeMessage = UiSchema.TaggedEnum({
  Dismissed: {},
});

const DevCatalogNotice = Html.component({
  name: "DevCatalogNotice",
  model: Schema.Struct({ visible: Schema.Boolean }),
  message: DevCatalogNoticeMessage,
  restore: false,
}).make({
  init: () => ({ visible: true }),
  update: {
    Dismissed: ($) => $.evolve({ visible: false }),
  },
  view: (h, model) =>
    import.meta.env.DEV && model.visible
      ? h.aside
          .class("dev-catalog-notice")
          .attr("role", "status")
          .children(
            h.span(
              "Development catalog: real events were seeded for a two-day window.",
            ),
            h.button
              .class("modal-close")
              .attrs({
                type: "button",
                "aria-label": "Dismiss development catalog notice",
              })
              .on("click", DevCatalogNoticeMessage.Dismissed())
              .children("×"),
          )
      : View.text(""),
});

const ShellChromeMessage = UiSchema.TaggedEnum({
  ClickedSkipLink: {},
});

const ShellChrome = Html.component({
  name: "ShellChrome",
  model: Schema.Struct({}),
  message: ShellChromeMessage,
  reads: { session: SessionProvider },
  restore: false,
}).make({
  init: () => ({}),
  update: {
    ClickedSkipLink: ($) => $.run(focusMain),
  },
  parts: (p) => {
    const brandHref =
      p.reads.session.status === "authenticated"
        ? AppRoute.print(AppRoute.Home({ search: {} }))
        : AppRoute.print(AppRoute.Landing({ search: {} }));
    const feedbackHref = AppRoute.print(AppRoute.Feedback());
    return {
      brandHref,
      feedbackHref,
      skipLink: p.part("a", (el) =>
        el
          .class("skip-link")
          .attr("href", "#main-content")
          .on("click", ShellChromeMessage.ClickedSkipLink()),
      ),
      main: p.part("main", (el) =>
        el.ref(mainRef).attrs({ id: "main-content", tabindex: "-1" }),
      ),
    };
  },
});

export type AppShellOptions<Msg, R> = {
  readonly headerActions?: readonly HeaderAction<Msg>[] | undefined;
  readonly unsubscribeHref?: string | undefined;
  readonly children: View.Input<Msg, R>;
};

export const AppShell = <Msg, R>(
  h: Html.H<Msg>,
  options: AppShellOptions<Msg, R>,
) =>
  ShellChrome(h, {
    view: (chrome) =>
      h.div.children(
        DevCatalogNotice(h, { key: "dev-catalog-notice" }),
        chrome.skipLink(h.a).children("Skip to main content"),
        h.div.class("site-page").children(
          h.header.class("site-header").children(
            h.a
              .class("wordmark")
              .attr("href", chrome.brandHref)
              .children(
                BrandMark(h, {
                  key: "header-brand",
                  props: { class: "wordmark-mark", idPrefix: "header" },
                }),
                h.span.class("visually-hidden").children("Do they play today"),
                h.span
                  .class("wordmark-text")
                  .attr("aria-hidden", "true")
                  .children("dothey", h.em("play"), "today"),
              ),
            options.headerActions && options.headerActions.length > 0
              ? h.div
                  .class("site-header-actions")
                  .children(
                    options.headerActions.map((action) =>
                      action.href !== undefined
                        ? h.a
                            .class(headerActionClass(action.variant))
                            .attr("href", action.href)
                            .children(action.label)
                        : h.button
                            .class(headerActionClass(action.variant))
                            .attr("type", "button")
                            .on("click", action.onClick)
                            .children(action.label),
                    ),
                  )
              : undefined,
          ),
          chrome.main(h.main).children(options.children),
        ),
        h.footer.class("site-footer").children(
          h.div
            .class("site-footer-links")
            .children(
              options.unsubscribeHref === undefined
                ? undefined
                : h.a
                    .class("footer-link")
                    .attr("href", options.unsubscribeHref)
                    .children("Unsubscribe"),
              h.a
                .class("footer-link")
                .attr("href", chrome.feedbackHref)
                .children("Feedback"),
            ),
          BrandMark(h, {
            key: "footer-brand",
            props: { class: "footer-mark", idPrefix: "footer" },
          }),
        ),
      ),
  });
