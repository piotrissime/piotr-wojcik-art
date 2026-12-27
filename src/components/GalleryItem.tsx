import { Item } from "react-photoswipe-gallery";
import type { CSSProperties } from "react";
import classes from "./GalleryItem.module.css";
import OptimizedPicture from "./OptimizedPicture";
import type { GalleryImage } from "../utils/galleryImages";
import { getLightboxSources, preloadImage } from "../utils/lightboxImages";

interface GalleryItemProps {
  image: GalleryImage;
  index: number;
}

function formatNumber(num: number) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export default function GalleryItem({ image, index }: GalleryItemProps) {
  const { alt, title, artWidth, artHeight, unit, price, buyLink } = image;
  const { width, height, thumbnail, full } = image;
  const hasDimensions = Boolean(artWidth && artHeight);

  return (
    <article
      className={classes["gallery-item"]}
      style={{ "--ratio": width / height } as CSSProperties}
    >
      <Item<HTMLButtonElement>
        original={full.jpeg}
        width={width}
        height={height}
        thumbnail={thumbnail.jpeg}
        alt={alt}
      >
        {({ ref, open }) => (
          <button
            type="button"
            className={classes["image-button"]}
            ref={ref}
            onClick={open}
            aria-haspopup="dialog"
            // Fires on mouse hover, and on first contact for touch screens
            onPointerEnter={() =>
              preloadImage(getLightboxSources(thumbnail, full).full)
            }
          >
            <OptimizedPicture
              optimizedImages={thumbnail}
              alt={alt}
              width={width}
              height={height}
              loading={index > 12 ? "lazy" : "eager"}
            />
          </button>
        )}
      </Item>

      {title && <h2 className={classes.title}>{title}</h2>}
      {(hasDimensions || price) && (
        <div className={classes["dimensions-price"]}>
          {hasDimensions && (
            <p className={classes.dimensions}>
              {artWidth} × {artHeight} {unit}
            </p>
          )}
          {price && <p className={classes.price}>{formatNumber(price)} €</p>}
        </div>
      )}
      {buyLink && (
        <a
          href={buyLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-dark mt-3 w-full"
        >
          Acheter
        </a>
      )}
    </article>
  );
}
