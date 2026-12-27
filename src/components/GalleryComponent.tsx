import "photoswipe/dist/photoswipe.css";
import classes from "./GalleryComponent.module.css";
import { Gallery } from "react-photoswipe-gallery";
import GalleryItem from "./GalleryItem";
import Filters from "./Filters";
import { useState } from "react";
import type PhotoSwipe from "photoswipe";
import { getLightboxSources } from "../utils/lightboxImages";

// TODO: bug found -> Filter to "colors" and swap some images ; some black and white images will show.

interface GalleryProps {
  images: any;
}

export default function GalleryComponent({ images }: GalleryProps) {
  // Reverse the order of the images (from latests to oldest)
  const reversedImages = [...images].reverse();
  const [filter, setFilter] = useState("tous");

  const filteredImages =
    filter === "tous"
      ? reversedImages
      : reversedImages.filter((image) => image.frontmatter.type === filter);

  // Items are declared with their JPEG; swap in the format shown in the grid.
  // The preview is then already downloaded, and the large image is lighter.
  const applyDisplayedFormat = (pswp: PhotoSwipe) => {
    pswp.addFilter("itemData", (itemData) => {
      const image = images.find(
        ({ frontmatter }: any) =>
          frontmatter.optimizedImagesFull?.jpeg === itemData.src
      );
      if (!image) return itemData;

      const { preview, full } = getLightboxSources(
        image.frontmatter.optimizedImagesThumbnail,
        image.frontmatter.optimizedImagesFull
      );
      return { ...itemData, msrc: preview, src: full };
    });
  };

  return (
    <>
      <Filters setFilter={setFilter} filter={filter} />
      <div className={classes.gallery}>
        <Gallery onBeforeOpen={applyDisplayedFormat}>
          {filteredImages.map((image: any, index: number) => (
            <GalleryItem
              key={image.file}
              index={index}
              optimizedImagesThumbnail={
                image.frontmatter.optimizedImagesThumbnail
              }
              optimizedImagesFull={image.frontmatter.optimizedImagesFull}
              type={image.frontmatter.type}
              alt={image.frontmatter.alt}
              artWidth={image.frontmatter.artWidth}
              artHeight={image.frontmatter.artHeight}
              unit={image.frontmatter.unit}
              originalWidth={image.frontmatter.originalWidth}
              originalHeight={image.frontmatter.originalHeight}
              price={image.frontmatter.price}
              title={image.frontmatter.title}
              buyLink={image.frontmatter.buyLink}
            />
          ))}
        </Gallery>
      </div>
    </>
  );
}
