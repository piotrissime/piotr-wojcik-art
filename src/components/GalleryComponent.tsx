import "photoswipe/dist/photoswipe.css";
import classes from "./GalleryComponent.module.css";
import { Gallery } from "react-photoswipe-gallery";
import GalleryItem from "./GalleryItem";
import Filters from "./Filters";
import { useState } from "react";
import type PhotoSwipe from "photoswipe";
import type { GalleryImage } from "../utils/galleryImages";
import { getLightboxSources } from "../utils/lightboxImages";

interface GalleryProps {
  /** From latest to oldest */
  images: GalleryImage[];
}

export default function GalleryComponent({ images }: GalleryProps) {
  const [filter, setFilter] = useState("tous");

  const filteredImages =
    filter === "tous" ? images : images.filter(({ type }) => type === filter);

  // Items are declared with their WebP; swap in the format shown in the grid.
  // The preview is then already downloaded, and the large image is lighter.
  const applyDisplayedFormat = (pswp: PhotoSwipe) => {
    pswp.addFilter("itemData", (itemData) => {
      const image = images.find(({ full }) => full.webp === itemData.src);
      if (!image) return itemData;

      const { preview, full } = getLightboxSources(image.thumbnail, image.full);
      return { ...itemData, msrc: preview, src: full };
    });
  };

  return (
    <>
      <Filters setFilter={setFilter} filter={filter} />
      <div className={classes.gallery}>
        <Gallery onBeforeOpen={applyDisplayedFormat}>
          {filteredImages.map((image, index) => (
            <GalleryItem key={image.id} index={index} image={image} />
          ))}
        </Gallery>
      </div>
    </>
  );
}
