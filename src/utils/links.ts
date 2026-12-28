export const NAV_LINKS = [
  { label: "Accueil", href: "/" },
  { label: "Galerie", href: "/galerie/" },
  { label: "Contact", href: "/contact/" },
];

export const INSTAGRAM_URL = "https://www.instagram.com/piotrwojcik.art";
export const SHOP_URL = "https://www.etsy.com/fr/shop/PiotrWojcikPeintures";

// The contact page reads these parameters to fill in the form.
export const COMMISSION_URL = "/contact/?demande=sur-mesure";
export const getWorkInquiryUrl = (id: string) =>
  `/contact/?oeuvre=${encodeURIComponent(id)}`;
