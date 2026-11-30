// Partners position test — clicking the "Our partners" title moves the
// Partners strip between two spots so they can be compared:
//   "footer" (default): directly above the footer
//   "top": between the hero and the Check Out section, lifted up a bit
// The choice is remembered in localStorage and can be shared with
// ?partners=top or ?partners=footer.
// To remove the test, delete this script and its tag in index.html, and
// turn the title back into plain text in components/partners.html.

(function () {
  const STORAGE_KEY = "mexam-partners-position";
  const POSITIONS = ["footer", "top"];

  function readStored() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function place(position) {
    const partners = document.querySelector(".partners");
    const brands = document.querySelector(".brands");
    if (!partners || !brands) return;

    if (position === "top") brands.before(partners);
    else brands.after(partners);
    partners.classList.toggle("partners--top", position === "top");
    document.body.classList.toggle("partners-on-top", position === "top");

    const toggle = partners.querySelector("[data-partners-toggle]");
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(position === "top"));
      toggle.title = position === "top" ? "Move partners above the footer" : "Move partners under the logo";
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
      current = current === "top" ? "footer" : "top";
      place(current);
      save(current);
    });
  }

  document.addEventListener("mexa:components-loaded", init);
})();
