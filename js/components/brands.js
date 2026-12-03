// Renders the brand showcase list (Check Out section). Data lives in js/data/brands.data.js.
// Images are optional — missing/broken images automatically fall back to a
// big initial letter (handled in main.js). If a brand has a `website`, the
// whole card links out to it (opens in a new tab).

(function () {
  function buildGrid(container) {
    if (!container) return;

    const brands = window.MEXA_BRANDS || [];

    container.innerHTML = brands.map((brand) => {
      const initial = brand.name.trim().charAt(0).toUpperCase();
      const slug = brand.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const image = brand.image || `assets/brands/${slug}.jpg`;
      const tag = brand.website ? "a" : "div";
      const linkAttrs = brand.website
        ? `href="${brand.website}" target="_blank" rel="noopener noreferrer"`
        : "";
      const desc = brand.description ? `<p class="brand__desc">${brand.description}</p>` : "";
      const c = brand.colors || {};
      const style = [
        c.bg && `--row-bg: ${c.bg}`,
        c.text && `--row-text: ${c.text}`,
        c.accent && `--row-accent: ${c.accent}`,
        c.media && `--row-media: ${c.media}`,
      ].filter(Boolean).join("; ");
      const fit = brand.fit === "cover" || brand.fit === "contain" ? brand.fit : "auto";
      const name = brand.logo
        ? `<img class="brand__logo" src="${brand.logo}" alt="${brand.name}" />`
        : brand.name;
      return `
        <article class="brand" style="${style}">
          <div class="brand__inner">
            <${tag} class="brand__media" data-fit="${fit}" data-fallback-letter="${initial}" ${linkAttrs} aria-label="${brand.name}">
              <img src="${image}" alt="" />
            </${tag}>
            <div class="brand__info">
              <h3>${name}</h3>
              <p class="brand__tag">${brand.tag}</p>
              ${desc}
            </div>
          </div>
        </article>`;
    }).join("");
  }

  // fit "auto": once the image loads, show it whole when its shape is far
  // from the window's (a square packshot in a wide band, a tall phone
  // screenshot), and crop it to fill when the shapes are close.
  const AUTO_FIT_LIMIT = 1.35;

  function applyAutoFit(media) {
    const img = media.querySelector("img");
    if (!img || !img.naturalWidth || !media.clientHeight) return;
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const boxRatio = media.clientWidth / media.clientHeight;
    const off = Math.max(imgRatio / boxRatio, boxRatio / imgRatio);
    media.classList.toggle("brand__media--contain", off > AUTO_FIT_LIMIT);
  }

  function initAutoFit(container) {
    const auto = [...container.querySelectorAll('.brand__media[data-fit="auto"]')];
    auto.forEach((media) => {
      const img = media.querySelector("img");
      if (img.complete) applyAutoFit(media);
      else img.addEventListener("load", () => applyAutoFit(media), { once: true });
    });
    if (auto.length && "ResizeObserver" in window) {
      const ro = new ResizeObserver((entries) => entries.forEach((e) => applyAutoFit(e.target)));
      auto.forEach((media) => ro.observe(media));
    }
  }

  function init() {
    const container = document.querySelector("[data-brands-grid]");
    buildGrid(container);
    if (container) initAutoFit(container);
    window.dispatchEvent(new CustomEvent("mexa:apply-fallbacks"));
  }

  document.addEventListener("mexa:components-loaded", init);
})();