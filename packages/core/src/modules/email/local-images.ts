import { Effect, Option } from "effect";
import { Base64 } from "effect/encoding";

export type InlineImage = {
  readonly content: string;
  readonly contentId: string;
  readonly filename: string;
};

const imageSrc = /(<img\b[^>]*?\bsrc=")([^"]+)(")/g;

const loopbackHosts = new Set(["localhost", "127.0.0.1", "[::1]"]);

const loopbackUrl = (src: string) => {
  if (!URL.canParse(src)) return undefined;
  const url = new URL(src);
  return loopbackHosts.has(url.hostname) ? url : undefined;
};

const fetchImage = (url: URL) =>
  Effect.tryPromise(async () => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status.toString()}`);
    return Base64.encode(new Uint8Array(await response.arrayBuffer()));
  });

/**
 * Mail clients can't reach a dev stage's localhost images, so each one is
 * fetched here and embedded as an inline attachment. Production image URLs
 * are public and pass through untouched.
 */
export const inlineLoopbackImages = Effect.fn("Email.inlineLoopbackImages")(
  function* (html: string) {
    const images = new Map<string, InlineImage>();

    for (const [, , src = ""] of html.matchAll(imageSrc)) {
      const url = loopbackUrl(src);
      if (url === undefined || images.has(src)) continue;

      const content = yield* fetchImage(url).pipe(
        Effect.tapError((cause) =>
          Effect.logWarning("email: could not inline local image", {
            src,
            cause,
          }),
        ),
        Effect.option,
      );
      if (Option.isNone(content)) continue;

      images.set(src, {
        content: content.value,
        contentId: `local-image-${images.size.toString()}`,
        filename: url.pathname.split("/").at(-1) ?? "image",
      });
    }

    return {
      html: html.replace(
        imageSrc,
        (match, open: string, src: string, close: string) => {
          const image = images.get(src);
          return image === undefined
            ? match
            : `${open}cid:${image.contentId}${close}`;
        },
      ),
      attachments: images.size > 0 ? Array.from(images.values()) : undefined,
    };
  },
);
