(() => {
  const currentUrl = new URL(window.location.href);
  const legacyTechnologyHashes = new Set([
    "#ecosystem",
    "#research",
    "#publications",
    "#papers-active-context",
    "#papers-provided-context"
  ]);
  const legacyApplicationHashes = new Set([
    "#cases", "#case-domain-title",
    "#case-store", "#case-parking", "#case-cloud",
    "#tab-store", "#tab-parking", "#tab-cloud"
  ]);
  const legacyM1Hashes = new Set([
    "#benchmarks",
    "#bench-suite",
    "#bench-industry",
    "#tab-suite",
    "#tab-industry",
    "#quickstart",
    "#qsTabs",
    "#qsCopyBtn",
    "#qsCode"
  ]);

  function redirectLegacyHomeLink() {
    if (!document.getElementById("overview")) return false;
    const hash = window.location.hash;
    let destination;
    if (legacyTechnologyHashes.has(hash)) {
      destination = "./technology.html";
    } else if (!isEnglish && legacyApplicationHashes.has(hash)) {
      destination = "./applications.html";
    } else if (!isEnglish && legacyM1Hashes.has(hash)) {
      destination = "./castmind-m1.html";
    } else {
      return false;
    }
    const target = new URL(destination, window.location.href);
    target.search = window.location.search;
    target.hash = hash;
    window.location.replace(target);
    return true;
  }

  if (redirectLegacyHomeLink()) return;
  window.addEventListener("hashchange", redirectLegacyHomeLink);

  // Keep the chosen language across links between the site's pages.
  if (isEnglish) {
    document.querySelectorAll("a[data-site-link]").forEach(link => {
      const target = new URL(link.href, currentUrl);
      target.searchParams.set("lang", "en");
      link.href = target.href;
    });
  }

  const menu = document.querySelector(".menu-toggle");
  const links = document.getElementById("navLinks");
  const navbar = menu.closest(".navbar");
  const familyMenu = links.querySelector(".nav-family");
  function toggleMenu(open) {
    menu.setAttribute("aria-expanded", open);
    links.classList.toggle("open", open);
    if (!open) familyMenu.open = false;
  }
  menu.addEventListener("click", event => {
    const open = !links.classList.contains("open");
    toggleMenu(open);
    if (open && event.detail === 0) links.querySelector("a").focus();
  });
  document.addEventListener("click", event => {
    if (menu.contains(event.target)) return;
    const selectedLink = event.target.closest("a");
    if (selectedLink || !familyMenu.contains(event.target)) familyMenu.open = false;
    if (links.classList.contains("open") && (selectedLink || !links.contains(event.target))) toggleMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    if (familyMenu.open && familyMenu.contains(event.target)) {
      familyMenu.open = false;
      familyMenu.querySelector("summary").focus();
    } else if (links.classList.contains("open")) {
      toggleMenu(false);
      menu.focus();
    }
  });
  document.addEventListener("focusin", event => {
    if (familyMenu.open && !familyMenu.contains(event.target)) familyMenu.open = false;
    if (links.classList.contains("open") && !navbar.contains(event.target)) toggleMenu(false);
  });
  const compactMenu = window.matchMedia(isEnglish ? "(max-width: 1200px)" : "(max-width: 900px)");
  function updateMenuLayout() {
    navbar.classList.toggle("compact-nav", compactMenu.matches);
    toggleMenu(false);
  }
  compactMenu.addEventListener("change", updateMenuLayout);
  updateMenuLayout();
})();
