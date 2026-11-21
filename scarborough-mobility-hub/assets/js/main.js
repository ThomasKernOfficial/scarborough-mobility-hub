(() => {
  "use strict";

  // Mobile navigation: keep the control state in sync with the menu visibility.
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav-links");
  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isExpanded));
      navigation.classList.toggle("is-open", !isExpanded);
      menuButton.querySelector(".sr-only").textContent = isExpanded
        ? "Open navigation menu"
        : "Close navigation menu";
    });

    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a") && window.matchMedia("(max-width: 820px)").matches) {
        menuButton.setAttribute("aria-expanded", "false");
        navigation.classList.remove("is-open");
        menuButton.querySelector(".sr-only").textContent = "Open navigation menu";
      }
    });
  }

  // Directory search and category filtering, used on the three directory pages.
  const searchInput = document.getElementById("service-search");
  const filterSelect = document.getElementById("service-filter");
  const serviceCards = Array.from(document.querySelectorAll("[data-service-card]"));
  const resultsCount = document.getElementById("results-count");
  const noResults = document.getElementById("no-results");

  if (serviceCards.length && searchInput && filterSelect) {
    const filterCards = () => {
      const searchTerm = searchInput.value.trim().toLocaleLowerCase();
      const selectedType = filterSelect.value;
      let visibleCount = 0;

      serviceCards.forEach((card) => {
        const typeMatches = selectedType === "all" || card.dataset.type === selectedType;
        const searchableText = `${card.dataset.search || ""} ${card.textContent}`.toLocaleLowerCase();
        const searchMatches = !searchTerm || searchableText.includes(searchTerm);
        const isVisible = typeMatches && searchMatches;
        card.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
      });

      if (resultsCount) {
        resultsCount.textContent = `Showing ${visibleCount} of ${serviceCards.length} ${serviceCards.length === 1 ? "resource" : "resources"}`;
      }
      if (noResults) noResults.hidden = visibleCount !== 0;
    };

    searchInput.addEventListener("input", filterCards);
    filterSelect.addEventListener("change", filterCards);
  }

  // ArcGIS integration. This project uses Esri's embeddable custom element,
  // not an iframe URL. Set the map options in assets/js/config.js.
  const arcgisMap = document.getElementById("arcgis-map");
  const mapPlaceholder = document.getElementById("map-placeholder");
  const arcgisConfig = window.SCARBOROUGH_HUB_CONFIG?.arcgis;

  if (arcgisMap && mapPlaceholder) {
    const hasValidConfig = Boolean(
      arcgisConfig &&
      typeof arcgisConfig.itemId === "string" && arcgisConfig.itemId.trim() &&
      typeof arcgisConfig.portalUrl === "string" &&
      /^https:\/\//i.test(arcgisConfig.portalUrl.trim())
    );

    if (hasValidConfig) {
      arcgisMap.setAttribute("item-id", arcgisConfig.itemId.trim());
      arcgisMap.setAttribute("portal-url", arcgisConfig.portalUrl.trim());
      arcgisMap.setAttribute("theme", arcgisConfig.theme || "light");
      arcgisMap.style.width = "100%";
      arcgisMap.style.height = "100%";
      arcgisMap.setAttribute("role", "region");
      arcgisMap.setAttribute("aria-label", "Interactive Scarborough cycling map");

      if (arcgisConfig.center) arcgisMap.setAttribute("center", arcgisConfig.center);
      if (arcgisConfig.scale) arcgisMap.setAttribute("scale", String(arcgisConfig.scale));
      if (arcgisConfig.legendEnabled) arcgisMap.setAttribute("legend-enabled", "");
      if (arcgisConfig.basemapGalleryEnabled) arcgisMap.setAttribute("basemap-gallery-enabled", "");
      if (arcgisConfig.timeBarEnabled) arcgisMap.setAttribute("time-bar-enabled", "");

      arcgisMap.hidden = false;
      mapPlaceholder.hidden = true;
    } else {
      arcgisMap.hidden = true;
      mapPlaceholder.hidden = false;
    }
  }
})();
