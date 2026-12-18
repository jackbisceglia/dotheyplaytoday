import { Schema } from "effect";
import { UiSchema } from "effect/ui";
import { Html } from "effect/ui/html";
import { Tooltip } from "effect/ui/kit/Tooltip";

const Message = UiSchema.TaggedEnum({ Opened: {}, Closed: {} });

export const ComingSoon = Html.component({
  name: "ComingSoon",
  props: Schema.Struct({
    class: Schema.optionalKey(Schema.String),
    message: Schema.optionalKey(Schema.String),
  }),
  model: Schema.Struct({ open: Schema.Boolean }),
  message: Message,
  slots: ["label"],
  restore: false,
}).make({
  init: () => ({ open: false }),
  update: {
    Opened: ($) => $.evolve({ open: true }),
    Closed: ($) => $.evolve({ open: false }),
  },
  view: (h, { open }) =>
    Tooltip(h, {
      props: {
        open,
        side: "bottom",
        align: "center",
        sideOffset: 8,
        collisionPadding: 8,
        delay: 0,
        closeDelay: 0,
        disableHoverablePopup: true,
        describesTrigger: true,
      },
      onEmit: {
        RequestedOpen: () => Message.Opened(),
        RequestedClose: () => Message.Closed(),
      },
      view: (tooltip) =>
        h.div.class("coming-soon").children(
          tooltip
            .trigger(
              h.button.class(h.props.class).attrs({
                type: "button",
                "aria-disabled": "true",
              }),
            )
            .children(h.slots.label),
          tooltip
            .positioner(h.div.class("tooltip-positioner"))
            .children(
              tooltip
                .popup(h.div.class("tooltip-popup"))
                .children(h.props.message ?? "Coming soon"),
            ),
        ),
    }),
});
