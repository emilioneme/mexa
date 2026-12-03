// Brand data source.
// Add/edit brands here — no need to touch brands.js.
// `image` is optional: if missing or the file fails to load, the UI
// automatically falls back to a big initial letter filling the rectangle.
// `website` is optional: if present, the image links out to that site.
// `description` is the paragraph shown next to the image on wide screens.
// `colors` paints the brand's band in its own palette:
//   bg     — band background
//   text   — name and description (keep 4.5:1 or more against bg)
//   accent — the small tag line under the name
//   media  — optional backdrop behind the image (e.g. "#ffffff" for a
//            product shot on white)
// `logo` is optional: when set, the brand's logo replaces the text name.
// `fit` controls how the image fills its window:
//   "cover"   — crop to fill (photos, screenshots)
//   "contain" — show the whole image on the media backdrop (packshots, logos)
//   omitted   — decide from the image's shape: if it is much taller or
//               wider than the window it is shown whole, otherwise cropped

window.MEXA_BRANDS = [
  {
    name: "Ecomoist",
    tag: "Non-toxic electronics care",
    description: "We develop advanced, non-toxic cleaning solutions that not only enhance the lifespan of electronic devices but also contribute to a more sustainable and healthier future.",
    image: "assets/brands/ecomoist-product.webp",
    logo: "assets/brands/ecomoist-logo.webp",
    website: "https://ecomoist.online/",
    fit: "contain",
    // Sage, leaf green and forest from the Ecomoist logo and bottle
    colors: { bg: "#e0e8d9", text: "#303b2a", accent: "#4a6340", media: "#ffffff" },
  },
  {
    name: "Finca la Isla",
    tag: "Sustainable Goods",
    description: "Organic products from Finca la Isla in Mexico, brought to British and European shelves. Placeholder text: replace with the real brand story.",
    image: "assets/brands/finca-la-isla.png",
    website: "https://fincalaisla.com.mx/",
    fit: "cover",
    // Ochre, cream and yellow from the Finca la Isla pattern
    colors: { bg: "#7f5719", text: "#fbf3e2", accent: "#f8e3a8" },
  },
  {
    name: "Origin Vanilla",
    tag: "Pure Vanilla Products",
    description: "Pure Mexican vanilla for home bakers and kitchens across the UK. Placeholder text: replace with the real brand story.",
    website: "vanilla-brand/index.html",
    // The Green Highlight palette from vanilla-brand/css/themes/green-highlight.css
    colors: { bg: "#1f3d2b", text: "#f3f1e4", accent: "#87c355" },
  },
];
