import { getImage } from "astro:assets";
import { getCollection } from "astro:content";
import type { ImageMetadata } from "astro";
import type { OptimizedImages } from "./lightboxImages";

export interface GalleryImage {
  id: string;
  type: string;
  alt: string;
  title?: string;
  artWidth?: number;
  artHeight?: number;
  unit?: string;
  price?: number;
  buyLink?: string;
  /** Size of the original file, in pixels */
  width: number;
  height: number;
  thumbnail: OptimizedImages;
  full: OptimizedImages;
}

const FULL_MAX_WIDTH = 1600;

const imageModules = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/images/**/*.{jpg,jpeg,png,gif,webp}",
  { eager: true }
);

/** Works share a row height, so wide ones are displayed larger and need more pixels. */
function getThumbnailWidth({ width, height }: ImageMetadata) {
  return Math.min(width, Math.max(600, Math.round((450 * width) / height)));
}

async function optimize(
  src: ImageMetadata,
  width: number
): Promise<OptimizedImages> {
  const [avif, webp, jpeg] = await Promise.all(
    (["avif", "webp", "jpeg"] as const).map((format) =>
      getImage({ src, format, width })
    )
  );
  return { avif: avif.src, webp: webp.src, jpeg: jpeg.src };
}

/** Returns the works with their optimized images, from latest to oldest. */
export async function getGalleryImages(limit?: number): Promise<GalleryImage[]> {
  const entries = (await getCollection("galleryItems")).sort((a, b) =>
    a.id < b.id ? 1 : -1
  );

  const images = await Promise.all(
    entries.slice(0, limit).map(async ({ id, data }) => {
      const { imgSrc, ...details } = data;
      const source = imageModules[`/${imgSrc}`]?.default;
      if (!source) {
        console.warn(`Image not found for ${id}: ${imgSrc}`);
        return undefined;
      }

      return {
        id,
        ...details,
        width: source.width,
        height: source.height,
        thumbnail: await optimize(source, getThumbnailWidth(source)),
        full: await optimize(source, Math.min(source.width, FULL_MAX_WIDTH)),
      };
    })
  );

  return images.filter((image) => image !== undefined);
}
