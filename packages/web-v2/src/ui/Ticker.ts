import type { Html } from "effect/ui/html";

const matchups = [
  "BOS @ NYK · 7:30 PM",
  "KC vs BUF · 4:25 PM",
  "UFC 333 · 10:00 PM",
  "NYY @ LAD · 7:10 PM",
  "DUKE vs UNC · 9:00 PM",
  "TOR @ BOS · 7:00 PM",
  "MIL vs CHI · 8:00 PM",
  "OSU @ MICH · 12:00 PM",
];

export const Ticker = <Msg>(h: Html.H<Msg>) =>
  h.div
    .class("ticker")
    .attr("aria-hidden", "true")
    .children(
      h.div
        .class("ticker-mask")
        .children(
          h.div
            .class("ticker-track")
            .children(
              [...matchups, ...matchups].map((matchup) =>
                h.span
                  .class("ticker-item")
                  .children(h.span.class("ticker-dot").children("●"), matchup),
              ),
            ),
        ),
    );
