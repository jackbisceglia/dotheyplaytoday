import { SecureRandom } from "effect/crypto";

export const CloudflareCryptoLayer = SecureRandom.layerWebCrypto;
