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
      <source srcSet={optimizedImages.webp} type="image/webp" />
      <source srcSet={optimizedImages.jpeg} type="image/jpeg" />
      <img
        src={optimizedImages.jpeg}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
      />
    </picture>
  );
}
