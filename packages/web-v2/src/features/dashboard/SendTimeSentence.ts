import type { Html } from "effect/ui/html";

import { formatSecondsLocal, sendTimeIntervals } from "../../lib/time.js";

type SendTimeOptions<Msg> = {
  readonly savedTimes: readonly number[];
  readonly editing: boolean;
  readonly saving: boolean;
  readonly seconds: number;
  readonly onChange: (seconds: number) => Msg;
};

export function SendTimeSentence<Msg>(
  h: Html.H<Msg>,
  options: SendTimeOptions<Msg>,
) {
  return h.p.class("dashboard-lede").children(
    "We'll email you",
    (options.editing || options.savedTimes.length > 0) && [
      " at ",
      options.editing
        ? h.select
            .class("lede-select")
            .attr("aria-label", "Send time")
            .disabled(options.saving)
            .value(String(options.seconds))
            .on("change", ({ value }) => options.onChange(Number(value)))
            .children(
              sendTimeIntervals.map(({ value, label }) =>
                h.option
                  .key(String(value))
                  .attr("value", String(value))
                  .children(label),
              ),
            )
        : h.strong(options.savedTimes.map(formatSecondsLocal).join(" / ")),
    ],
    " on event day",
  );
}
