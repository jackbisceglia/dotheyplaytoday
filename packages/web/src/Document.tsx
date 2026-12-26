import { HydrationScript } from "@solidjs/web";
import type { ParentProps } from "solid-js";

import archivo from "./fonts/Archivo-latin.woff2";
import inter from "./fonts/Inter-latin.woff2";
import { hint } from "./lib/auth/hint.js";
import { paths } from "./lib/paths.js";
import { activeThemes } from "./lib/themes.js";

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
        <HydrationScript />
      </head>
      <body>
        {props.children}
        {/* Fonts load behind the JavaScript. In the head, Chrome would also
            hold the first paint for them. */}
        <link
          rel="preload"
          href={archivo}
          as="font"
          type="font/woff2"
          crossorigin="anonymous"
          fetchpriority="low"
        />
        <link
          rel="preload"
          href={inter}
          as="font"
          type="font/woff2"
          crossorigin="anonymous"
          fetchpriority="low"
        />
      </body>
    </html>
  );
}
