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

window.MEXA_BRANDS = [
  {
    name: "Finca la Isla",
    tag: "Sustainable Goods",
    description: "Organic products from Finca la Isla in Mexico, brought to British and European shelves. Placeholder text: replace with the real brand story.",
    image: "assets/brands/finca-la-isla.png",
    website: "https://fincalaisla.com.mx/",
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
