import type { Html } from "effect/ui/html";

import { BrandMark } from "./BrandMark.js";

export const Splash = <Msg>(h: Html.H<Msg>) =>
  h.div
    .class("splash")
    .attrs({ role: "status", "aria-label": "Loading" })
    .children(BrandMark(h, { props: { class: "splash-mark" } }));
