import { For } from "solid-js";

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

export function Ticker() {
  return (
    <div class="ticker" aria-hidden="true">
      <div class="ticker-mask">
        <div class="ticker-track">
          <For each={[...matchups, ...matchups]}>
            {(matchup) => (
              <span class="ticker-item">
                <span class="ticker-dot">●</span>
                {matchup}
              </span>
            )}
          </For>
        </div>
      </div>
    </div>
  );
}
