import { Html } from "effect/ui/html";

export const signupSuccessTitleRef = Html.ref("signupSuccessTitle", "h3");

export const SignupSuccess = <Msg>(h: Html.H<Msg>, hidden: boolean) =>
  h.div
    .class("signup-success")
    .attrs({
      hidden: hidden ? "" : undefined,
      role: "status",
      "aria-atomic": "true",
    })
    .children(
      h.p
        .class("signup-success-mark")
        .attr("aria-hidden", "true")
        .children(
          h.svg
            .class("signup-success-check")
            .attrs({
              viewBox: "0 0 24 24",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
            })
            .children(
              h.path.attrs({
                d: "M5 12.5L9.5 17L19 7.5",
                stroke: "currentColor",
                "stroke-width": "3.2",
                "stroke-linecap": "square",
                "stroke-linejoin": "miter",
              }),
            ),
        ),
      h.h3
        .class("signup-success-title")
        .attr("tabindex", "-1")
        .ref(signupSuccessTitleRef)
        .children("Check your email to start your updates."),
      h.p
        .class("signup-success-copy")
        .children(
          "Follow the confirmation link to verify your email. Your teams and schedule are saved.",
        ),
    );
