import type { OptimizedImages } from "../utils/lightboxImages";

interface OptimizedPictureProps {
  optimizedImages: OptimizedImages;
  alt: string;
  width: number;
  height: number;
  loading?: "lazy" | "eager";
}

export default function OptimizedPicture({
  optimizedImages,
  alt,
  width,
  height,
  loading = "lazy",
}: OptimizedPictureProps) {
  return (
    <picture>
      <source srcSet={optimizedImages.avif} type="image/avif" />
      <img
        // Lets lightboxImages.ts find which format the browser chose
        data-work
        src={optimizedImages.webp}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
      />
    </picture>
  );
}
