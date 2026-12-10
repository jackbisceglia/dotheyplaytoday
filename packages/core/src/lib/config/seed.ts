import { Config } from "effect";

import { EmailAddressFromString } from "../../modules/users/schema.js";

export const SeedEmail = Config.schema(EmailAddressFromString, "SEED_EMAIL");

export const SeedConfig = Config.all({
  email: SeedEmail.pipe(Config.withDefault("fan@example.com")),
});
