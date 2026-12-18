import { Schema } from "effect";
import { View } from "effect/ui";
import { type Html, HtmlSubscription } from "effect/ui/html";
import { Dialog, type DialogEvents } from "effect/ui/kit/Dialog";
import { Drawer, type DrawerEvents } from "effect/ui/kit/Drawer";

export const MOBILE_MODAL_QUERY = "(max-width: 560px)";
export const ModalVariant = Schema.Literals(["dialog", "drawer"]);
export type ModalVariant = typeof ModalVariant.Type;

export const onModalBreakpoint = <Msg>(onChange: (isMobile: boolean) => Msg) =>
  HtmlSubscription.onMediaQuery(MOBILE_MODAL_QUERY, onChange);

type FocusInput<Msg> = ReturnType<Html.H<Msg>["input"]["attr"]>;

export type ResponsiveModalOptions<Msg, R = never> = {
  readonly open: boolean;
  readonly variant: ModalVariant;
  readonly stepKey: string;
  readonly title: View.Children<Msg, never>;
  readonly body: (initialFocus: FocusInput<Msg>) => View.Children<Msg, R>;
  readonly onRequestedClose: () => Msg;
  readonly onSettled: (open: boolean) => Msg;
};

export const ResponsiveModal = <Msg, R>(
  h: Html.H<Msg>,
  options: ResponsiveModalOptions<Msg, R>,
) => {
  const onEmit = (event: DialogEvents | DrawerEvents): Msg | undefined => {
    switch (event._tag) {
      case "RequestedClose":
        return options.onRequestedClose();
      case "Settled":
        return options.onSettled(event.open);
      default:
        return undefined;
    }
  };
  const close = h.button.class("modal-close").attr("aria-label", "Close");

  if (options.variant === "drawer") {
    return Drawer(h, {
      props: {
        open: options.open,
        swipeDirection: "down",
        virtualKeyboard: true,
      },
      onEmit,
      view: (drawer) => {
        const portal = drawer.portal(h.div);
        if (portal === undefined) return h.div.attr("hidden", "");
        const step = h.div
          .class("login-step")
          .key(options.stepKey)
          .children(
            drawer.title(h.h2.class("login-title")).children(options.title),
            options.body(drawer.initialFocus(h.input)),
          );
        const popup = View.build(drawer.popup(h.div.class("login-drawer")), [
          h.div.class("login-drawer-handle").attr("aria-hidden", "true"),
          drawer.close(close).children("×"),
          drawer.content(h.div.class("login-drawer-content")).children(step),
        ]);
        return portal.children(
          drawer.backdrop(h.div.class("modal-scrim")),
          drawer
            .viewport(h.div.class("drawer-viewport"))
            .children({ ...popup, tag: "section" }),
        );
      },
    });
  }

  return Dialog(h, {
    props: { open: options.open, modal: true },
    onEmit,
    view: (dialog) => {
      const portal = dialog.portal(h.div);
      if (portal === undefined) return h.div.attr("hidden", "");
      const step = h.div
        .class("login-step")
        .key(options.stepKey)
        .children(
          dialog.title(h.h2.class("login-title")).children(options.title),
          options.body(dialog.initialFocus(h.input)),
        );
      // The kits accept only a div builder for popup. Keep the decorated
      // node and its owned handlers when changing the rendered tag.
      const popup = View.build(dialog.popup(h.div.class("login-modal")), [
        dialog.close(close).children("×"),
        step,
      ]);
      return portal.children(
        dialog.backdrop(h.div.class("modal-scrim")),
        dialog
          .viewport(h.div.class("modal-viewport"))
          .children({ ...popup, tag: "section" }),
      );
    },
  });
};
