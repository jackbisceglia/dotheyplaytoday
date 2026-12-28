import { Stage } from "alchemy";
import type { RuntimeContext } from "alchemy/RuntimeContext";
import { makeExecutionMemo } from "alchemy/Runtime/ExecutionMemo";
import * as Cloudflare from "@alchemy.run/cloudflare";
import { isDevStage } from "@dtpt/core/lib/alchemy/stage";
import { ApiUrl } from "@dtpt/core/lib/config/api";
import { SeedConfig } from "@dtpt/core/lib/config/seed";
import { WebUrl } from "@dtpt/core/lib/config/web";
import { Id } from "@dtpt/core/lib/id/service";
import { exactOptional } from "@dtpt/core/lib/utils";
import {
  sendSignInCode,
  sendSignInLink,
} from "@dtpt/core/modules/email/transactional/sign-in";
import {
  sendConfirmationCode,
  sendConfirmationLink,
} from "@dtpt/core/modules/email/transactional/confirmation";
import {
  EmailAddressFromString,
  usersTable,
} from "@dtpt/core/modules/users/schema";
import {
  authAccountsTable,
  authSessionsTable,
  authVerificationsTable,
} from "@dtpt/core/modules/auth/schema";
import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware, isAPIError } from "better-auth/api";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { drizzle } from "drizzle-orm/node-postgres";
import { emailOTP, magicLink } from "better-auth/plugins";
import {
  Boolean,
  Context,
  Effect,
  Layer,
  Option,
  Redacted,
  Schema,
} from "effect";
import type { Headers } from "effect/http/Headers";
import { Pool } from "pg";

import { AuthConfig, constants } from "./config.js";

const decodeRecipientContext = Schema.decodeUnknownOption(
  Schema.Struct({
    user: Schema.Struct({
      email: EmailAddressFromString,
      emailVerified: Schema.Boolean,
    }),
  }),
);

const confirmsEmail = Schema.is(
  Schema.Struct({ confirmsEmail: Schema.Literal(true) }),
);

const decodeEmailBody = Schema.decodeUnknownOption(
  Schema.Struct({ email: EmailAddressFromString }),
);

const decodeSignInCodeBody = Schema.decodeUnknownOption(
  Schema.Struct({
    email: EmailAddressFromString,
    type: Schema.Literal("sign-in"),
  }),
);

const createAuthPool = (connectionString: string) =>
  Effect.acquireRelease(
    Effect.sync(
      () =>
        new Pool({
          connectionString,
          max: 1,
          connectionTimeoutMillis: 5000,
          query_timeout: 5000,
        }),
    ),
    (pool) => Effect.promise(() => pool.end()),
  );

export class AuthRequestError extends Schema.TaggedError<AuthRequestError>()(
  "AuthRequestError",
  { cause: Schema.Defect() },
) {}

const getDevUserEmail = Effect.fn("Auth.getDevUserEmail")(function* (
  stage: string,
) {
  if (stage === "production" || !isDevStage(stage)) {
    return Option.none();
  }

  return yield* SeedConfig.pipe(
    Effect.map((config) => config.email),
    Effect.option,
  );
});

export const makeAuthInstance = Effect.fn("Auth.makeInstance")(function* (
  connectionString: string,
) {
  const config = yield* AuthConfig;
  const stage = yield* Stage;
  const apiUrl = new URL(yield* ApiUrl);
  const webUrl = new URL("/", yield* WebUrl);
  const devUserEmail = yield* getDevUserEmail(stage);
  const homeUrl = new URL("/home", webUrl);
  const pool = yield* createAuthPool(connectionString);
  const cloudflare = yield* Cloudflare.WorkerExecutionContext;
  // Preserve runtime config and Id when Better Auth calls back into Effect.
  const runPromise = Effect.runPromiseWith(yield* Effect.context<Id>());

  const isDevUserStaticOtp = (email: string) =>
    Option.isSome(devUserEmail) && email === devUserEmail.value;

  const client = betterAuth({
    appName: "dotheyplaytoday",
    basePath: "/api/auth",
    baseURL: apiUrl.origin,
    secret: Redacted.value(config.secret),
    trustedOrigins: [apiUrl.origin, webUrl.origin],
    database: drizzleAdapter(drizzle({ client: pool }), {
      provider: "pg",
      transaction: true,
      schema: {
        user: usersTable,
        session: authSessionsTable,
        account: authAccountsTable,
        verification: authVerificationsTable,
      },
    }),
    user: {
      additionalFields: {
        timezone: { type: "string", required: true, input: false },
      },
    },
    disabledPaths: [
      "/update-user",
      "/email-otp/check-verification-otp",
      "/email-otp/verify-email",
      "/email-otp/request-password-reset",
      "/email-otp/reset-password",
      "/forget-password/email-otp",
      "/email-otp/request-email-change",
      "/email-otp/change-email",
    ],
    rateLimit: {
      enabled: true,
      window: 60,
      max: 100,
      customRules: {
        "/sign-in/magic-link": { window: 60, max: 5 },
        "/magic-link/verify": { window: 60, max: 10 },
        "/email-otp/send-verification-otp": { window: 60, max: 5 },
        "/sign-in/email-otp": { window: 60, max: 10 },
      },
    },
    advanced: {
      disableOriginCheck: false,
      useSecureCookies: apiUrl.protocol === "https:",
      ipAddress: { ipAddressHeaders: ["cf-connecting-ip"] },
    },
    hooks: {
      before: createAuthMiddleware(async (ctx) => {
        if (ctx.path === "/email-otp/send-verification-otp") {
          const body = decodeSignInCodeBody(ctx.body);

          if (Option.isNone(body)) {
            throw APIError.fromStatus("BAD_REQUEST", {
              message: "Invalid OTP type",
            });
          }

          const email = body.value.email;
          const account =
            await ctx.context.internalAdapter.findUserByEmail(email);
          const user = account?.user;

          if (!user) return ctx.json({ success: true });

          return {
            context: {
              body: { email },
              context: { user },
            },
          };
        }

        if (ctx.path === "/sign-in/email-otp") {
          const body = decodeEmailBody(ctx.body);

          if (Option.isNone(body)) return;

          const account = await ctx.context.internalAdapter.findUserByEmail(
            body.value.email,
          );

          return {
            context: {
              body: { email: body.value.email },
              context: {
                confirmsEmail: account?.user.emailVerified === false,
              },
            },
          };
        }

        if (ctx.path !== "/sign-in/magic-link") return;

        const body = decodeEmailBody(ctx.body);

        if (Option.isNone(body)) return;

        const account = await ctx.context.internalAdapter.findUserByEmail(
          body.value.email,
        );

        const user = account?.user ?? null;
        const isUserVerified = user?.emailVerified ?? false;

        return {
          context: {
            body: {
              callbackURL: Boolean.match(isUserVerified, {
                onTrue: () => homeUrl.href,
                onFalse: () => new URL("?confirmation=1", homeUrl).href,
              }),
              // TODO: surface the failed-link message as a toast, mirroring the confirmation marker.
              errorCallbackURL: webUrl.href,
            },
            context: { user },
          },
        };
      }),
      after: createAuthMiddleware(async (ctx) => {
        if (ctx.path !== "/sign-in/email-otp") return;

        const returned = ctx.context.returned;

        if (!confirmsEmail(ctx.context) || isAPIError(returned)) return;
        if (typeof returned !== "object" || returned === null) return;

        return ctx.json({ ...returned, confirmation: true });
      }),
    },
    plugins: [
      magicLink({
        disableSignUp: true,
        expiresIn: 15 * 60,
        storeToken: "hashed",
        sendMagicLink: (options, endpoint) => {
          if (!endpoint) return;

          const recipient = decodeRecipientContext(endpoint.context);

          if (Option.isNone(recipient)) return;

          const { email, emailVerified } = recipient.value.user;
          const send = emailVerified
            ? sendSignInLink(email, options.url)
            : sendConfirmationLink(email, options.url);

          cloudflare.raw.waitUntil(runPromise(send.pipe(Effect.ignore)));
        },
      }),
      emailOTP({
        disableSignUp: true,
        expiresIn: 10 * 60,
        storeOTP: "hashed",
        allowedAttempts: 3,
        ...exactOptional(
          Option.getOrUndefined(devUserEmail),
          function (devUserEmail) {
            return {
              generateOTP({ email, type }: { email: string; type: string }) {
                if (type === "sign-in" && email === devUserEmail) {
                  return constants.devUserOtp;
                }

                // Fall back to Better Auth's default OTP generator outside the dev user case.
                return undefined;
              },
            };
          },
        ),
        sendVerificationOTP: ({ otp }, endpoint) => {
          const recipient = decodeRecipientContext(endpoint?.context);

          if (Option.isSome(recipient)) {
            const { email, emailVerified } = recipient.value.user;

            if (isDevUserStaticOtp(email)) return Promise.resolve();

            const send = emailVerified
              ? sendSignInCode(email, otp)
              : sendConfirmationCode(email, otp);

            cloudflare.raw.waitUntil(runPromise(send.pipe(Effect.ignore)));
          }

          return Promise.resolve();
        },
      }),
    ],
  });

  const use = <A>(f: (auth: typeof client) => PromiseLike<A>) =>
    Effect.tryPromise({
      try: () => f(client),
      catch: (cause) => new AuthRequestError({ cause }),
    });

  const getSession = Effect.fn("Auth.getSession")((headers: Headers) =>
    use((client) => client.api.getSession({ headers })),
  );

  return { use, client, getSession };
});

type AuthInstance = Effect.Success<ReturnType<typeof makeAuthInstance>>;

export class Auth extends Context.Service<
  Auth,
  {
    readonly use: <A>(
      f: (client: AuthInstance["client"]) => PromiseLike<A>,
    ) => Effect.Effect<A, AuthRequestError, RuntimeContext>;
    readonly getSession: (
      headers: Headers,
    ) => Effect.Effect<
      Effect.Success<ReturnType<AuthInstance["getSession"]>>,
      AuthRequestError,
      RuntimeContext
    >;
  }
>()("@dtpt/api/Auth") {
  static make = Effect.fn("Auth.make")(function* (
    connectionString: Cloudflare.Hyperdrive.ConnectClient["connectionString"],
  ) {
    const id = yield* Id;
    const stage = yield* Stage;
    // Better Auth holds its pool and email callbacks for the current execution.
    const acquire = yield* makeExecutionMemo(
      connectionString.pipe(
        Effect.flatMap((connection) =>
          makeAuthInstance(Redacted.value(connection)),
        ),
        Effect.provideService(Id, id),
        Effect.provideService(Stage, stage),
        Effect.orDie,
      ),
    );
    return Auth.of({
      use: (f) => Effect.flatMap(acquire, (auth) => auth.use(f)),
      getSession: (headers) =>
        Effect.flatMap(acquire, (auth) => auth.getSession(headers)),
    });
  });
}

export function createAuthLayerFromHyperdriveResource(
  client: Pick<Cloudflare.Hyperdrive.ConnectClient, "connectionString">,
) {
  return Layer.effect(Auth, Auth.make(client.connectionString));
}
