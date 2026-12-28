import type { APIRoute } from "astro";
import { getGalleryImages } from "../utils/galleryImages";
import {
  formatDimensions,
  formatPrice,
  getWorkName,
} from "../utils/workText";

export interface WorkSummary {
  id: string;
  name: string;
  /** Dimensions, and price or “Vendu”, when known */
  details: string;
  image: string;
}

/** Lets the contact page show the work chosen in the gallery. */
export const GET: APIRoute = async () => {
  const works = (await getGalleryImages()).map(
    (work): WorkSummary => ({
      id: work.id,
      name: getWorkName(work),
      details: [formatDimensions(work), formatPrice(work)]
        .filter(Boolean)
        .join(" · "),
      image: work.thumbnail.webp,
    })
  );

  return Response.json(works);
};
