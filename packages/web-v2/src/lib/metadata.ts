import { Head } from "effect/ui";
import { HtmlHead } from "effect/ui/html";

export function pageHead(title: string, description: string) {
  return [
    Head.title(title),
    HtmlHead.meta({ name: "description", content: description }),
    HtmlHead.meta({ property: "og:type", content: "website" }),
    HtmlHead.meta({ property: "og:site_name", content: "dotheyplaytoday" }),
    HtmlHead.meta({ property: "og:title", content: title }),
    HtmlHead.meta({ property: "og:description", content: description }),
    HtmlHead.meta({ name: "twitter:card", content: "summary_large_image" }),
  ];
}
