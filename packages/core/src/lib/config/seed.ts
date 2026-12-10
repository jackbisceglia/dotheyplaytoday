import { Config } from "effect";

import { EmailAddressFromString } from "../../modules/users/schema.js";

export const SeedConfig = Config.all({
  email: Config.schema(EmailAddressFromString, "SEED_EMAIL").pipe(
    Config.withDefault("fan@example.com"),
  ),
});
