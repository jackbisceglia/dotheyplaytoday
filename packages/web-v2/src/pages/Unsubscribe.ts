import { exactOptional } from "@dtpt/core/lib/utils";
import { Result, Schema } from "effect";
import { Html } from "effect/ui/html";

import { UnsubscribeConfirmation } from "../features/unsubscribe/Confirmation.js";
import { UnsubscribeNotFound } from "../features/unsubscribe/NotFound.js";
import { decodeUnsubscribeToken } from "../features/unsubscribe/token.js";
import { pageHead } from "../lib/metadata.js";
import { AppRoute } from "../lib/routes.js";
import { AppShell } from "../ui/AppShell.js";

const landingHref = AppRoute.print(AppRoute.Landing({ search: {} }));

export const Unsubscribe = Html.component({
  name: "Unsubscribe",
  props: Schema.Struct({ token: Schema.optional(Schema.String) }),
  model: Schema.Struct({}),
  message: Schema.Never,
  restore: false,
}).make({
  init: () => ({}),
  head: () =>
    pageHead(
      "Unsubscribe | dotheyplaytoday",
      "Confirm that you want to stop dotheyplaytoday emails.",
    ),
  update: ($) => $.model,
  view: (h) => {
    const token =
      h.props.token === undefined
        ? Result.succeed(undefined)
        : decodeUnsubscribeToken(h.props.token);

    return AppShell(h, {
      headerActions: [{ href: landingHref, label: "Home" }],
      children: Result.isFailure(token)
        ? UnsubscribeNotFound(h)
        : UnsubscribeConfirmation(h, {
            key: "unsubscribe-confirmation",
            props: exactOptional(token.success, (token) => ({ token })),
          }),
    });
  },
});
