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
      ].filter(Boolean).join("; ");
      return `
        <article class="brand" style="${style}">
          <div class="container brand__inner">
            <${tag} class="brand__media" data-fallback-letter="${initial}" ${linkAttrs} aria-label="${brand.name}">
              <img src="${image}" alt="" />
            </${tag}>
            <div class="brand__info">
              <h3>${brand.name}</h3>
              <p class="brand__tag">${brand.tag}</p>
              ${desc}
            </div>
          </div>
        </article>`;
    }).join("");
  }

  function init() {
    buildGrid(document.querySelector("[data-brands-grid]"));
    window.dispatchEvent(new CustomEvent("mexa:apply-fallbacks"));
  }

  document.addEventListener("mexa:components-loaded", init);
})();