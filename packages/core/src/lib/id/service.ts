import { Context, Effect, Layer, Schema } from "effect";
import { SecureRandom } from "effect/crypto";

/**
 * Accepts branded ID schemas by their construction surface only, without
 * forcing the full Schema type/inference machinery into the service contract.
 */
export type BrandedIdSchema<A> = {
  readonly make: (value: string) => A;
};

export class Id extends Context.Service<
  Id,
  {
    readonly generate: () => Effect.Effect<string>;
    readonly makeFromBrandedSchema: <A>(
      schema: BrandedIdSchema<A>,
    ) => Effect.Effect<A>;
  }
>()("@dtpt/core/Id") {
  /**
   * Pure helper for defining branded UUID schemas while keeping ID schema
   * construction under the same module-level `Id` API as runtime generation.
   */
  static SchemaBranded = <TBrand extends string>(
    brand: Parameters<typeof Schema.brand<TBrand>>[0],
  ) => Schema.String.check(Schema.isUUID()).pipe(Schema.brand<TBrand>(brand));
}

export const IdLayer = Layer.effect(
  Id,
  Effect.gen(function* () {
    const crypto = yield* SecureRandom.SecureRandom;

    const generate: Id["Service"]["generate"] = Effect.fn("Id.generate")(() =>
      crypto.uuidV4(),
    );

    const makeFromBrandedSchema: Id["Service"]["makeFromBrandedSchema"] =
      Effect.fn("Id.makeFromBrandedSchema")((schema) =>
        generate().pipe(Effect.map(schema.make)),
      );

    return Id.of({ generate, makeFromBrandedSchema });
  }),
);
