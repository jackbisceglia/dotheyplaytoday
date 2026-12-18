import {
  EmailAddress,
  EmailAddressFromString,
} from "@dtpt/core/modules/users/schema";
import { Effect, Layer, Option, Result, Schema, Stream } from "effect";
import { Command, Component, Subscription, UiSchema } from "effect/ui";
import { Html, HtmlCommand } from "effect/ui/html";

import {
  ModalVariant,
  onModalBreakpoint,
  ResponsiveModal,
} from "../../ui/ResponsiveModal.js";

const decodeEmail = Schema.decodeUnknownResult(EmailAddressFromString);
const decodeConfirmation = Schema.decodeUnknownOption(
  Schema.Struct({ confirmation: Schema.Literal(true) }),
);
const codeLength = 6;
const sendError = "We couldn't send your code. Try again.";
const emailInputRef = Html.ref("loginEmail", "input");
const codeInputRef = Html.ref("loginCode", "input");

function codeError(code: string | undefined) {
  switch (code) {
    case "INVALID_OTP":
      return "That code isn't right. Check it and try again.";
    case "OTP_EXPIRED":
    case "TOO_MANY_ATTEMPTS":
      return "That code has expired. Send a new one.";
    default:
      return "We couldn't sign you in. Try again.";
  }
}

export const LoginProps = Schema.Struct({ open: Schema.Boolean });
export type LoginProps = typeof LoginProps.Type;

export const LoginEvents = UiSchema.TaggedEnum({
  Closed: {},
  SignedIn: { confirmation: Schema.Boolean },
});
export type LoginEvents = typeof LoginEvents.Type;

const Step = UiSchema.TaggedEnum({ Email: {}, Code: { sentTo: EmailAddress } });
const Model = Schema.Struct({
  step: Step,
  email: Schema.String,
  code: Schema.String,
  pending: Schema.Literals(["none", "sending", "resending", "verifying"]),
  requestSeq: Schema.Number,
  error: Schema.Option(Schema.String),
  status: Schema.Option(Schema.String),
  isMobile: Schema.Boolean,
  activeVariant: ModalVariant,
  mediaKnown: Schema.Boolean,
  observedOpen: Schema.Boolean,
  closeRequested: Schema.Boolean,
});

const seqField = { seq: Schema.Number };

const Message = UiSchema.TaggedEnum({
  EditedEmail: { value: Schema.String },
  EditedCode: { value: Schema.String },
  SubmittedEmail: {},
  SubmittedCode: {},
  ClickedResend: {},
  ClickedReset: {},
  RequestedClose: {},
  ChangedOpen: {},
  ChangedBreakpoint: { isMobile: Schema.Boolean },
  Settled: { open: Schema.Boolean },
  SentCodeSucceeded: { ...seqField, sentTo: EmailAddress },
  SentCodeFailed: seqField,
  VerifiedCodeSucceeded: { ...seqField, confirmation: Schema.Boolean },
  VerifiedCodeFailed: {
    ...seqField,
    reason: Schema.optionalKey(Schema.String),
  },
});

export class SendOtpCode extends Command.Service<SendOtpCode>()(
  "Login/SendOtpCode",
  {
    args: { ...seqField, email: EmailAddress },
    success: Message,
    mode: "switch",
  },
) {}

export class VerifyOtpCode extends Command.Service<VerifyOtpCode>()(
  "Login/VerifyOtpCode",
  {
    args: { ...seqField, email: EmailAddress, otp: Schema.String },
    success: Message,
    mode: "switch",
  },
) {}

type AuthResponse = {
  readonly error: { readonly code?: string | undefined } | null;
};
type AuthFetchOptions = {
  readonly fetchOptions: { readonly signal: AbortSignal };
};

export type LoginAuthClient = {
  readonly emailOtp: {
    readonly sendVerificationOtp: (
      input: AuthFetchOptions & {
        readonly email: string;
        readonly type: "sign-in";
      },
    ) => Promise<AuthResponse>;
  };
  readonly signIn: {
    readonly emailOtp: (
      input: AuthFetchOptions & {
        readonly email: string;
        readonly otp: string;
      },
    ) => Promise<AuthResponse & { readonly data: unknown }>;
  };
};

export function makeLoginCommandLayers(authClient: LoginAuthClient) {
  const send = SendOtpCode.toLayer(({ email, seq }) =>
    Effect.tryPromise((signal) =>
      authClient.emailOtp.sendVerificationOtp({
        email,
        type: "sign-in",
        fetchOptions: { signal },
      }),
    ).pipe(
      Effect.timeout("10 seconds"),
      Effect.match({
        onSuccess: ({ error }) =>
          error === null
            ? Message.SentCodeSucceeded({ seq, sentTo: email })
            : Message.SentCodeFailed({ seq }),
        onFailure: () => Message.SentCodeFailed({ seq }),
      }),
    ),
  );
  const verify = VerifyOtpCode.toLayer(({ email, otp, seq }) =>
    Effect.tryPromise((signal) =>
      authClient.signIn.emailOtp({ email, otp, fetchOptions: { signal } }),
    ).pipe(
      Effect.timeout("10 seconds"),
      Effect.match({
        onSuccess: ({ error, data }) => {
          if (error === null) {
            return Message.VerifiedCodeSucceeded({
              seq,
              confirmation: Option.isSome(decodeConfirmation(data)),
            });
          }
          return error.code === undefined
            ? Message.VerifiedCodeFailed({ seq })
            : Message.VerifiedCodeFailed({ seq, reason: error.code });
        },
        onFailure: () => Message.VerifiedCodeFailed({ seq }),
      }),
    ),
  );
  return Layer.merge(send, verify);
}

const draft = {
  step: Step.Email(),
  code: "",
  error: Option.none(),
  status: Option.none(),
  pending: Model.fields.pending.make("none"),
};
const modalVariant = (isMobile: boolean): ModalVariant =>
  isMobile ? "drawer" : "dialog";
const changedOpen = Subscription.make(
  "Login/open",
  Stream.make(Message.ChangedOpen()),
);
const interruptSend = Command.interrupt(SendOtpCode);
const interruptVerify = Command.interrupt(VerifyOtpCode);

const focusEmail = HtmlCommand.focus(emailInputRef, () => Component.noop);
const focusCode = HtmlCommand.focus(codeInputRef, () => Component.noop);

const isCurrentRequest = (seq: number, currentSeq: number, open: boolean) =>
  open && seq === currentSeq;

export const Login = Html.component({
  name: "Login",
  props: LoginProps,
  model: Model,
  message: Message,
  events: LoginEvents,
  restore: false,
}).make({
  init: ($) => ({
    ...draft,
    email: "",
    requestSeq: 0,
    isMobile: false,
    activeVariant: "dialog",
    mediaKnown: false,
    observedOpen: $.props.open,
    closeRequested: false,
  }),
  subscriptions: ({ model, props }) => [
    onModalBreakpoint((isMobile) => Message.ChangedBreakpoint({ isMobile })),
    props.open !== model.observedOpen && changedOpen,
  ],
  update: {
    ChangedBreakpoint: ($, { isMobile }) =>
      $.evolve({
        isMobile,
        mediaKnown: true,
        activeVariant: $.model.mediaKnown
          ? $.model.activeVariant
          : modalVariant(isMobile),
      }),
    ChangedOpen: ($) => {
      if ($.props.open === $.model.observedOpen) return $.model;
      if ($.props.open) {
        return $.evolve({
          ...draft,
          email: "",
          closeRequested: false,
          observedOpen: true,
          activeVariant: modalVariant($.model.isMobile),
        });
      }
      return $.evolve({
        observedOpen: false,
        pending: "none",
        requestSeq: $.model.requestSeq + 1,
      }).run(interruptSend, interruptVerify);
    },
    RequestedClose: ($) => {
      if (!$.props.open || $.model.closeRequested) return $.model;
      return $.evolve({
        closeRequested: true,
        pending: "none",
        requestSeq: $.model.requestSeq + 1,
      })
        .run(interruptSend, interruptVerify)
        .emit(LoginEvents.Closed());
    },
    Settled: ($, { open }) =>
      open || $.props.open
        ? $.model
        : $.evolve({ ...draft, email: "", closeRequested: false }),
    EditedEmail: ($, { value }) => $.evolve({ email: value }),
    EditedCode: ($, { value }) => $.evolve({ code: value }),
    SubmittedEmail: ($) => {
      if (
        !$.props.open ||
        $.model.closeRequested ||
        $.model.pending !== "none" ||
        $.model.step._tag !== "Email"
      ) {
        return $.model;
      }
      const decoded = decodeEmail($.model.email);
      if (Result.isFailure(decoded)) {
        return $.evolve({ error: Option.some("Enter a valid email address.") });
      }
      const seq = $.model.requestSeq + 1;
      return $.evolve({
        pending: "sending",
        requestSeq: seq,
        error: Option.none(),
        status: Option.none(),
      }).run(SendOtpCode.make({ seq, email: decoded.success }));
    },
    ClickedResend: ($) => {
      if (
        !$.props.open ||
        $.model.closeRequested ||
        $.model.pending !== "none" ||
        $.model.step._tag !== "Code"
      ) {
        return $.model;
      }
      const seq = $.model.requestSeq + 1;
      return $.evolve({
        code: "",
        pending: "resending",
        requestSeq: seq,
        error: Option.none(),
        status: Option.none(),
      }).run(SendOtpCode.make({ seq, email: $.model.step.sentTo }));
    },
    SentCodeSucceeded: ($, { seq, sentTo }) => {
      if (!isCurrentRequest(seq, $.model.requestSeq, $.props.open))
        return $.model;
      if ($.model.pending === "resending") {
        return $.evolve({
          pending: "none",
          status: Option.some("We sent a new code."),
        });
      }
      return $.evolve({
        step: Step.Code({ sentTo }),
        code: "",
        pending: "none",
      }).run(focusCode);
    },
    SentCodeFailed: ($, { seq }) =>
      isCurrentRequest(seq, $.model.requestSeq, $.props.open)
        ? $.evolve({ pending: "none", error: Option.some(sendError) })
        : $.model,
    SubmittedCode: ($) => {
      if (
        !$.props.open ||
        $.model.closeRequested ||
        $.model.pending !== "none" ||
        $.model.step._tag !== "Code"
      ) {
        return $.model;
      }
      const otp = $.model.code.replace(/\D/g, "");
      if (otp.length !== codeLength) {
        return $.evolve({
          error: Option.some("Enter the 6-digit code from your email."),
        });
      }
      const seq = $.model.requestSeq + 1;
      return $.evolve({
        pending: "verifying",
        requestSeq: seq,
        error: Option.none(),
        status: Option.none(),
      }).run(VerifyOtpCode.make({ seq, email: $.model.step.sentTo, otp }));
    },
    VerifiedCodeSucceeded: ($, { seq, confirmation }) =>
      isCurrentRequest(seq, $.model.requestSeq, $.props.open)
        ? $.evolve({ requestSeq: seq + 1 }).emit(
            LoginEvents.SignedIn({ confirmation }),
          )
        : $.model,
    VerifiedCodeFailed: ($, { seq, reason }) =>
      isCurrentRequest(seq, $.model.requestSeq, $.props.open)
        ? $.evolve({ pending: "none", error: Option.some(codeError(reason)) })
        : $.model,
    ClickedReset: ($) =>
      $.props.open && !$.model.closeRequested
        ? $.evolve({ ...draft, requestSeq: $.model.requestSeq + 1 }).run(
            interruptSend,
            interruptVerify,
            focusEmail,
          )
        : $.model,
  },
  view: (h, model) => {
    const step = model.step;
    const isPending = model.pending !== "none";
    const isEmail = step._tag === "Email";
    const error = Option.map(model.error, (message) =>
      h.p.class("form-error").attr("role", "alert").children(message),
    );
    return ResponsiveModal(h, {
      open: h.props.open,
      variant:
        h.props.open && !model.observedOpen
          ? modalVariant(model.isMobile)
          : model.activeVariant,
      stepKey: step._tag,
      title: isEmail
        ? ["Welcome ", h.em("back.")]
        : ["Check your ", h.em("inbox.")],
      onRequestedClose: Message.RequestedClose,
      onSettled: (open) => Message.Settled({ open }),
      body: (input) =>
        isEmail
          ? [
              h.p
                .class("login-copy")
                .children("We'll email you a code to sign in."),
              h.form
                .class("login-form")
                .attr("novalidate", "")
                .on("submit", Message.SubmittedEmail(), {
                  preventDefault: "always",
                })
                .children(
                  h.label
                    .class("visually-hidden")
                    .attr("for", "login-email")
                    .children("Email"),
                  input
                    .ref(emailInputRef)
                    .class("form-input")
                    .attrs({
                      id: "login-email",
                      type: "email",
                      autocomplete: "email",
                      placeholder: "you@example.com",
                    })
                    .value(model.email)
                    .on("input", ({ value }) => Message.EditedEmail({ value })),
                  h.button
                    .class("btn btn-primary")
                    .attr("type", "submit")
                    .disabled(isPending)
                    .children(isPending ? "Sending…" : "Send code"),
                  Option.getOrUndefined(error),
                ),
            ]
          : [
              h.p
                .class("login-copy")
                .children(
                  "Enter the code we sent to ",
                  h.strong(step.sentTo),
                  ".",
                ),
              h.form
                .class("login-form")
                .on("submit", Message.SubmittedCode(), {
                  preventDefault: "always",
                })
                .children(
                  h.label
                    .class("visually-hidden")
                    .attr("for", "login-code")
                    .children("Sign-in code"),
                  input
                    .ref(codeInputRef)
                    .class("form-input login-code")
                    .attrs({
                      id: "login-code",
                      type: "text",
                      inputmode: "numeric",
                      autocomplete: "one-time-code",
                      maxlength: String(codeLength),
                      placeholder: "000000",
                    })
                    .value(model.code)
                    .on("input", ({ value }) => Message.EditedCode({ value })),
                  h.button
                    .class("btn btn-primary")
                    .attr("type", "submit")
                    .disabled(isPending)
                    .children(isPending ? "Signing in…" : "Sign in"),
                  Option.getOrUndefined(error),
                  Option.getOrUndefined(
                    Option.map(model.status, (message) =>
                      h.p
                        .class("form-hint")
                        .attr("role", "status")
                        .children(message),
                    ),
                  ),
                ),
              h.div
                .class("login-actions")
                .children(
                  h.button
                    .class("login-reset")
                    .attr("type", "button")
                    .disabled(isPending)
                    .on("click", Message.ClickedResend())
                    .children("Send a new code"),
                  h.button
                    .class("login-reset")
                    .attr("type", "button")
                    .on("click", Message.ClickedReset())
                    .children("Use a different email"),
                ),
            ],
    });
  },
});
