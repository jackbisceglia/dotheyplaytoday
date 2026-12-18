import type { View } from "effect/ui";
import type { Html } from "effect/ui/html";
import { ToastProvider, type ToastData } from "effect/ui/kit/Toast";

export { ToastProvider, type ToastData };

type AddToast = { readonly _tag: "RequestedAdd"; readonly toast: ToastData };
type CloseToast = { readonly _tag: "RequestedClose"; readonly id: string };

export const showToast = (toast: ToastData): AddToast => ({
  _tag: "RequestedAdd",
  toast,
});

export const dismissToast = (id: string): CloseToast => ({
  _tag: "RequestedClose",
  id,
});

export const Toast = <Msg, R>(h: Html.H<Msg>, body: () => View.Input<Msg, R>) =>
  ToastProvider(h, {
    props: { limit: 3, swipeDirections: ["left", "down"] },
    view: (provider) =>
      h.div(
        body(),
        provider.viewport(h.div.class("toast-viewport")).children(
          provider.toasts.map((toast) =>
            provider.root({ element: h.div.class("toast"), toast }).children(
              provider
                .content({ element: h.div.class("toast-content"), toast })
                .children(
                  toast.title === undefined
                    ? undefined
                    : provider
                        .title({
                          element: h.strong.class("toast-title"),
                          toast,
                        })
                        .children(toast.title),
                  toast.description === undefined
                    ? undefined
                    : provider
                        .description({
                          element: h.p.class("toast-description"),
                          toast,
                        })
                        .children(toast.description),
                ),
              provider
                .close({
                  element: h.button
                    .class("toast-close")
                    .attr("aria-label", "Dismiss"),
                  toast,
                })
                .children("×"),
            ),
          ),
        ),
      ),
  });
