import { Effect, Option, Queue, Schema, Stream } from "effect";
import { Subscription, UiSchema } from "effect/ui";
import { Html, HtmlCommand, HtmlSubscription } from "effect/ui/html";

const EYE_LOOK_RADIUS = 1.3;
const EYE_DAMP_DISTANCE = 96;
const point = Schema.Struct({ x: Schema.Number, y: Schema.Number });
const center = { x: 0, y: 0 };
const svgRef = Html.ref("brandMark", "svg");

const BrandMarkProps = Schema.Struct({
  class: Schema.optionalKey(Schema.String),
  idPrefix: Schema.optionalKey(Schema.String),
});

export type BrandMarkProps = typeof BrandMarkProps.Type;

const Message = UiSchema.TaggedEnum({
  ChangedMotion: { reduced: Schema.Boolean },
  MovedPointer: point.fields,
  MeasuredPupil: { ...point.fields, motionVersion: Schema.Number },
});

const decodePointer = Schema.decodeUnknownOption(
  Schema.Struct({
    pointerType: Schema.Literal("mouse"),
    x: Schema.Number,
    y: Schema.Number,
  }),
);

// The host supplies pointer payloads through GlobalEvents, though 4.2's
// onWindow event types do not expose pointermove.
const pointerMoves = Subscription.make(
  "brandMark/pointermove",
  Stream.callback<typeof Message.cases.MovedPointer.Type>(
    Effect.fnUntraced(function* (queue) {
      const events = yield* HtmlSubscription.GlobalEvents;
      yield* Effect.acquireRelease(
        Effect.sync(() =>
          events.listen(
            "window",
            "pointermove",
            { capture: false },
            (payload) => {
              const pointer = decodePointer(payload);
              if (Option.isSome(pointer)) {
                Queue.offerUnsafe(
                  queue,
                  Message.MovedPointer({
                    x: pointer.value.x,
                    y: pointer.value.y,
                  }),
                );
              }
            },
          ),
        ),
        (unlisten) => Effect.sync(unlisten),
      );
    }),
    { bufferSize: 1, strategy: "sliding" },
  ),
);

export const BrandMark = Html.component({
  name: "BrandMark",
  props: BrandMarkProps,
  model: Schema.Struct({
    pupil: point,
    reducedMotion: Schema.Boolean,
    motionVersion: Schema.Number,
  }),
  message: Message,
  restore: false,
}).make({
  init: () => ({ pupil: center, reducedMotion: false, motionVersion: 0 }),
  subscriptions: ({ model }) => [
    HtmlSubscription.onMediaQuery(
      "(prefers-reduced-motion: reduce)",
      (reduced) => Message.ChangedMotion({ reduced }),
    ),
    !model.reducedMotion && pointerMoves,
  ],
  update: {
    ChangedMotion: ($, { reduced }) =>
      $.evolve({
        reducedMotion: reduced,
        motionVersion: $.model.motionVersion + 1,
        pupil: reduced ? center : $.model.pupil,
      }),
    MovedPointer: ($, { x, y }) => {
      if ($.model.reducedMotion) return $.model;
      const motionVersion = $.model.motionVersion;
      return $.run(
        HtmlCommand.measure(svgRef, (rect) => {
          if (Option.isNone(rect))
            return Message.MeasuredPupil({ ...center, motionVersion });
          const dx = x - (rect.value.left + rect.value.width / 2);
          const dy = y - (rect.value.top + rect.value.height / 2);
          const distance = Math.hypot(dx, dy);
          const reach =
            EYE_LOOK_RADIUS * Math.min(1, distance / EYE_DAMP_DISTANCE);
          const angle = Math.atan2(dy, dx);
          return Message.MeasuredPupil({
            x: Math.cos(angle) * reach,
            y: Math.sin(angle) * reach,
            motionVersion,
          });
        }),
      );
    },
    MeasuredPupil: ($, { x, y, motionVersion }) =>
      $.model.reducedMotion || motionVersion !== $.model.motionVersion
        ? $.model
        : $.evolve({ pupil: { x, y } }),
  },
  view: (h, { pupil }) => {
    const frameId =
      h.props.idPrefix === undefined
        ? h.id("mascot-frame")
        : `mascot-frame-${h.props.idPrefix}`;
    const headId =
      h.props.idPrefix === undefined
        ? h.id("mascot-head")
        : `mascot-head-${h.props.idPrefix}`;
    const transform = `translate(${pupil.x.toFixed(3)}px, ${pupil.y.toFixed(3)}px)`;
    return h.svg
      .ref(svgRef)
      .class(h.props.class)
      .attrs({
        viewBox: "0 0 32 32",
        xmlns: "http://www.w3.org/2000/svg",
        "aria-hidden": "true",
      })
      .children(
        h.defs(
          h.clipPath
            .id(frameId)
            .children(h.rect.attrs({ width: "32", height: "32", rx: "5" })),
          h.clipPath
            .id(headId)
            .children(h.circle.attrs({ cx: "12", cy: "27.5", r: "19" })),
        ),
        h.g.attr("clip-path", `url(#${frameId})`).children(
          h.rect.attrs({ width: "32", height: "32", fill: "var(--ink)" }),
          h.circle.attrs({
            cx: "12",
            cy: "27.5",
            r: "19",
            fill: "var(--kelly)",
          }),
          h.g.attr("clip-path", `url(#${headId})`).children(
            h.rect.attrs({
              x: "-8",
              y: "11.6",
              width: "40",
              height: "3.7",
              fill: "var(--paper)",
            }),
          ),
          h.circle.attrs({
            cx: "6.1",
            cy: "17.25",
            r: "3.85",
            fill: "var(--kelly-deep)",
          }),
          h.circle.attrs({
            cx: "17.1",
            cy: "17.25",
            r: "3.85",
            fill: "var(--kelly-deep)",
          }),
          h.circle.attrs({
            cx: "6.5",
            cy: "16.8",
            r: "3.7",
            fill: "var(--paper)",
          }),
          h.circle.attrs({
            cx: "17.5",
            cy: "16.8",
            r: "3.7",
            fill: "var(--paper)",
          }),
          h.circle
            .class("mascot-pupil")
            .attrs({ cx: "7.9", cy: "15.7", r: "1.7", fill: "var(--ink)" })
            .style({ transform }),
          h.circle
            .class("mascot-pupil")
            .attrs({ cx: "18.7", cy: "15.7", r: "1.7", fill: "var(--ink)" })
            .style({ transform }),
        ),
      );
  },
});
