import { HydrationScript } from "@solidjs/web";
import type { ParentProps } from "solid-js";

import { earlyReads } from "./lib/earlyReads.js";
import { hint } from "./lib/auth/hint.js";
import { paths } from "./lib/paths.js";
import { activeThemes } from "./lib/themes.js";
import { bootSplash } from "./lib/ui/bootSplash.js";

const authHintScript = `try{if(location.pathname==="${paths.landing}"&&localStorage.getItem("${hint.key}")==="1")location.replace("${paths.home}")}catch{}`;

export default function Document(props: ParentProps) {
  const themes = activeThemes().join(" ");
  return (
    <html lang="en" data-themes={themes || undefined}>
      <head>
        <meta charset="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" />
        <script>{authHintScript}</script>
        <script>{bootSplash.script}</script>
        <script>{earlyReads.script}</script>
        <HydrationScript />
      </head>
      <body>
        {props.children}
        {/* Must follow the whole shell: hydrating a partial one kills the page.
            Async, so it does not wait for the streamed catalog. */}
        <script type="module" async src="/src/entry-client.tsx" />
      </body>
    </html>
  );
}
