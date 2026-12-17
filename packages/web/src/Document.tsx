import { HydrationScript } from "@solidjs/web";
import type { ParentProps } from "solid-js";

import { hint } from "./lib/auth/hint.js";
import { paths } from "./lib/paths.js";

// Winter runs December 1 through New Year's Day, Christmas on December 25, by
// the visitor's own calendar. Set before first paint; global.css keys the
// holiday art off it. Dev builds take ?season=winter|christmas to preview.
const seasonScript = `try{var d=new Date(),m=d.getMonth(),n=d.getDate(),s=m===11?(n===25?"christmas":"winter"):m===0&&n===1?"winter":"";${import.meta.env.DEV ? 's=new URLSearchParams(location.search).get("season")??s;' : ""}if(s)document.documentElement.dataset.season=s}catch{}`;

const authHintScript = `try{if(location.pathname==="${paths.landing}"&&localStorage.getItem("${hint.key}")==="1")location.replace("${paths.home}")}catch{}`;

export default function Document(props: ParentProps) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" />
        <script>{seasonScript}</script>
        <script>{authHintScript}</script>
        <HydrationScript />
      </head>
      <body>{props.children}</body>
    </html>
  );
}
