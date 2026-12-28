import type { GalleryImage } from "./galleryImages";

const CATEGORY_NAMES: Record<string, string> = {
  "black-white": "peinture noir et blanc",
  colour: "peinture couleur",
  drawing: "gravure",
};

/** Many works have no title: their category helps tell them apart. */
export function getWorkName({ title, type }: GalleryImage) {
  if (title) return title;
  const category = CATEGORY_NAMES[type];
  return category ? `Sans titre (${category})` : "Sans titre";
}

export function formatDimensions({ artWidth, artHeight, unit }: GalleryImage) {
  if (!artWidth || !artHeight) return undefined;
  return `${artWidth} × ${artHeight} ${unit ?? ""}`.trim();
}

/** Sold works say so instead of showing their price. */
export function formatPrice({ price, sold }: GalleryImage) {
  if (sold) return "Vendu";
  if (!price) return undefined;
  return `${price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} €`;
}
