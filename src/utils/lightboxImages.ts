export type ImageFormat = "avif" | "webp" | "jpeg";
export type OptimizedImages = Record<ImageFormat, string>;

let displayedFormat: ImageFormat | undefined;

// Keeps preloaded images alive, so the lightbox reuses them without a new request.
const preloadedImages = new Map<string, HTMLImageElement>();

/** Finds which <picture> format this browser uses, from any image it has chosen. */
export function getDisplayedFormat(): ImageFormat {
  if (displayedFormat) return displayedFormat;

  const image = Array.from(
    document.querySelectorAll<HTMLImageElement>("picture img")
  ).find(({ currentSrc }) => currentSrc);
  if (!image) return "jpeg";

  const source = Array.from(
    image.parentElement!.querySelectorAll("source")
  ).find(
    ({ srcset }) => new URL(srcset, document.baseURI).href === image.currentSrc
  );
  displayedFormat = (source?.type.replace("image/", "") ??
    "jpeg") as ImageFormat;
  return displayedFormat;
}

/** Picks the preview and the large image in the format displayed in the grid. */
export function getLightboxSources(
  thumbnails: OptimizedImages,
  fullImages: OptimizedImages
) {
  const format = getDisplayedFormat();
  return { preview: thumbnails[format], full: fullImages[format] };
}

/** Starts loading a large image early, unless the visitor saves data. */
export function preloadImage(src: string) {
  const { connection } = navigator as Navigator & {
    connection?: { saveData?: boolean };
  };
  if (connection?.saveData || preloadedImages.has(src)) return;

  const image = new Image();
  image.onerror = () => preloadedImages.delete(src);
  image.src = src;
  preloadedImages.set(src, image);
}
