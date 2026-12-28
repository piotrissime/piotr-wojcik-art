import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// The CMS saves emptied optional fields as "", so treat those as missing.
const emptyToUndefined = (value: unknown) =>
  value === "" || value === null ? undefined : value;
const optionalNumber = z.preprocess(
  emptyToUndefined,
  z.coerce.number().optional()
);
const optionalText = z.preprocess(
  emptyToUndefined,
  z.coerce.string().trim().optional()
);

// The fields are defined for the CMS in public/admin/config.yml: keep both in sync.
const galleryItems = defineCollection({
  loader: glob({
    pattern: "*.md",
    base: "./src/content/galleryItems",
    // Keep the file name as is: it starts with the date, which sets the order.
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: ({ image }) =>
    z.object({
      // The CMS saves "src/assets/...": Astro needs the leading slash to find it.
      imgSrc: z
        .string()
        .transform((path) => `/${path}`)
        .pipe(image()),
      type: z.string(),
      alt: z.coerce.string(),
      title: optionalText,
      artWidth: optionalNumber,
      artHeight: optionalNumber,
      unit: optionalText,
      price: optionalNumber,
      sold: z.boolean().default(false),
      buyLink: optionalText,
    }),
});

export const collections = { galleryItems };
