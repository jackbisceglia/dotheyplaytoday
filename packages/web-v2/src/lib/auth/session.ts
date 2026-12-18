import { Effect, Queue, Schema, Stream } from "effect";
import { Command, Subscription, UiSchema } from "effect/ui";
import { Html } from "effect/ui/html";

import { AuthClient, getSessionStatus } from "./client.js";
import { hint } from "./hint.js";

export const SessionValue = Schema.Struct({
  status: Schema.Literals([
    "pending",
    "unavailable",
    "authenticated",
    "unauthenticated",
  ]),
});

const SessionMessage = UiSchema.TaggedEnum({
  ChangedSession: { session: SessionValue },
  RefetchSession: {},
  ClearSession: {},
});

const synchronizeHint = Command.make(
  "SynchronizeSessionHint",
  { args: { authenticated: Schema.Boolean }, mode: "queue" },
  ({ authenticated }) => Effect.sync(authenticated ? hint.set : hint.clear),
);

export class RefetchSession extends Command.Service<RefetchSession>()(
  "RefetchSession",
  {
    success: Schema.Void,
  },
) {
  static readonly layer = this.toLayer(
    Effect.gen(function* () {
      const auth = yield* AuthClient;
      return () => Effect.promise(() => auth.useSession.get().refetch());
    }),
  );
}

const sessionChanges = Stream.callback<
  typeof SessionMessage.Type,
  never,
  AuthClient
>(
  Effect.fnUntraced(function* (queue) {
    const auth = yield* AuthClient;
    yield* Effect.acquireRelease(
      Effect.sync(() =>
        auth.useSession.subscribe((state) => {
          Queue.offerUnsafe(
            queue,
            SessionMessage.ChangedSession({
              session: { status: getSessionStatus(state) },
            }),
          );
        }),
      ),
      (unsubscribe) => Effect.sync(unsubscribe),
    );
  }),
);

export const SessionProvider = Html.component({
  name: "SessionProvider",
  model: SessionValue,
  message: SessionMessage,
  shares: {
    schema: SessionValue,
    value: ({ model }) => model,
    receives: ["RefetchSession", "ClearSession"],
  },
}).make({
  init: () => ({ status: "pending" }),
  update: {
    ChangedSession: ($, { session }) => {
      if (session.status === $.model.status) return $.model;
      if (
        session.status === "authenticated" ||
        session.status === "unauthenticated"
      ) {
        return $.set(session).run(
          synchronizeHint
            .make({
              authenticated: session.status === "authenticated",
            })
            .pipe(Command.asNoop),
        );
      }
      return session;
    },
    RefetchSession: ($) => $.run(RefetchSession.make().pipe(Command.asNoop)),
    ClearSession: ($) =>
      $.set({ status: "unauthenticated" }).run(
        synchronizeHint.make({ authenticated: false }).pipe(Command.asNoop),
      ),
  },
  subscriptions: () => [Subscription.make("auth.session", sessionChanges)],
  parts: (_p, model) => model,
});
