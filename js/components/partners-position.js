// Partners position test — each click on the "Our partners" title moves the
// Partners strip to the next of three spots so they can be compared:
//   "footer" (default): directly above the footer
//   "top": between the hero and the Check Out section, hero moved up
//   "legal": inside the footer, just above the "All rights reserved" line
// The choice is remembered in localStorage and can be shared with
// ?partners=footer, ?partners=top or ?partners=legal.
// To remove the test, delete this script and its tag in index.html, and
// turn the title back into plain text in components/partners.html.

(function () {
  const STORAGE_KEY = "mexam-partners-position";
  const POSITIONS = ["footer", "top", "legal"];
  const NEXT_LABEL = {
    footer: "Move partners under the logo",
    top: "Move partners into the footer",
    legal: "Move partners above the footer",
  };

  function readStored() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function place(position) {
    const partners = document.querySelector(".partners");
    const brands = document.querySelector(".brands");
    if (!partners || !brands) return;

    const legalLine = document.querySelector(".site-footer__bottom");
    if (position === "top") brands.before(partners);
    else if (position === "legal" && legalLine) legalLine.before(partners);
    else brands.after(partners);
    partners.classList.toggle("partners--top", position === "top");
    partners.classList.toggle("partners--legal", position === "legal");
    document.body.classList.toggle("partners-on-top", position === "top");

    const toggle = partners.querySelector("[data-partners-toggle]");
    if (toggle) {
      toggle.title = NEXT_LABEL[position] || NEXT_LABEL.footer;
    }
  }

  function save(position) {
    try { localStorage.setItem(STORAGE_KEY, position); } catch (e) { /* private mode */ }
    const url = new URL(window.location.href);
    url.searchParams.set("partners", position);
    history.replaceState(null, "", url);
  }

  function init() {
    const fromUrl = new URLSearchParams(window.location.search).get("partners");
    const stored = readStored();
    let current = "footer";
    if (POSITIONS.includes(fromUrl)) current = fromUrl;
    else if (POSITIONS.includes(stored)) current = stored;
    place(current);

    const toggle = document.querySelector("[data-partners-toggle]");
    if (!toggle) return;
    toggle.addEventListener("click", () => {
      current = POSITIONS[(POSITIONS.indexOf(current) + 1) % POSITIONS.length];
      place(current);
      save(current);
    });
  }

  document.addEventListener("mexa:components-loaded", init);
})();
