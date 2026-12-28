import { Item } from "react-photoswipe-gallery";
import type { CSSProperties } from "react";
import classes from "./GalleryItem.module.css";
import OptimizedPicture from "./OptimizedPicture";
import type { GalleryImage } from "../utils/galleryImages";
import { getLightboxSources, preloadImage } from "../utils/lightboxImages";
import { getWorkInquiryUrl } from "../utils/links";
import { formatDimensions, formatPrice } from "../utils/workText";

interface GalleryItemProps {
  image: GalleryImage;
  index: number;
}

export default function GalleryItem({ image, index }: GalleryItemProps) {
  const { id, alt, title, buyLink } = image;
  const { width, height, thumbnail, full } = image;
  const dimensions = formatDimensions(image);
  const price = formatPrice(image);
  const inquiryLabel = price
    ? "Demander cette œuvre"
    : "Se renseigner sur cette œuvre";

  return (
    <article
      className={classes["gallery-item"]}
      style={{ "--ratio": width / height } as CSSProperties}
    >
      <Item<HTMLButtonElement>
        original={full.webp}
        width={width}
        height={height}
        thumbnail={thumbnail.webp}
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
      {(dimensions || price) && (
        <div className={classes["dimensions-price"]}>
          {dimensions && <p className={classes.dimensions}>{dimensions}</p>}
          {price && <p className={classes.price}>{price}</p>}
        </div>
      )}
      {buyLink ? (
        <a
          href={buyLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Acheter sur Etsy : ${title ?? alt} (nouvel onglet)`}
          className="btn btn-dark mt-3 w-full"
        >
          Acheter sur Etsy
        </a>
      ) : (
        <a
          href={getWorkInquiryUrl(id)}
          aria-label={`${inquiryLabel} : ${title ?? alt}`}
          className={price ? "btn btn-dark mt-3 w-full" : classes.inquiry}
        >
          {inquiryLabel}
        </a>
      )}
    </article>
  );
}
