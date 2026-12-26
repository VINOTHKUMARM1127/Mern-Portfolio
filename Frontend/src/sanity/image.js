import imageUrlBuilder from "@sanity/image-url";
import { sanityConfig } from "./config";

// Image URLs need only the project and dataset, not the network client.
let builder;

export function urlFor(source) {
  if (!source) return null;
  builder ??= imageUrlBuilder(sanityConfig);
  return builder.image(source);
}

export function getImageUrl(source, { width = 800, quality = 80 } = {}) {
  if (!source) return null;
  if (typeof source === "string") return source;
  return urlFor(source).width(width).quality(quality).format("webp").url();
}
