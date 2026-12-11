// Carrousel des expositions en cours : flèches précédent / suivant
const track = document.querySelector(".carousel-track");
const prevButton = document.querySelector(".carousel-prev");
const nextButton = document.querySelector(".carousel-next");

if (track && prevButton && nextButton) {
  // Distance d'un défilement = largeur d'une carte + l'écart entre les cartes
  const getStep = () => {
    const card = track.querySelector(".expo-card");
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return card.getBoundingClientRect().width + gap;
  };

  prevButton.addEventListener("click", () => {
    track.scrollBy({ left: -getStep(), behavior: "smooth" });
  });

  nextButton.addEventListener("click", () => {
    track.scrollBy({ left: getStep(), behavior: "smooth" });
  });
}

// Menu burger (mobile)
const navToggle = document.querySelector(".nav-toggle");
const navList = document.getElementById("nav-list");

if (navToggle && navList) {
  const setMenu = (open) => {
    navList.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  };

  navToggle.addEventListener("click", () => {
    setMenu(!navList.classList.contains("is-open"));
  });

  // Un clic sur un lien referme le menu
  navList.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });

  // La touche Échap referme le menu
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });
}

// Filtres de la page des expositions (Date et Artistes)
const dateFilter = document.getElementById("filter-date");
const artistFilter = document.getElementById("filter-artist");

if (dateFilter && artistFilter) {
  const cards = document.querySelectorAll("article[data-artist]");
  const sections = document.querySelectorAll("main section.section");
  const noResults = document.getElementById("no-results");
  const resetButton = document.getElementById("reset-filters");

  const applyFilters = () => {
    const status = dateFilter.value;
    const artist = artistFilter.value;

    cards.forEach((card) => {
      const matchStatus = status === "all" || card.dataset.status === status;
      const matchArtist = artist === "all" || card.dataset.artist === artist;
      card.hidden = !(matchStatus && matchArtist);
    });

    // Une section dont toutes les expositions sont masquées disparaît aussi
    let visibleTotal = 0;
    sections.forEach((section) => {
      const visible = section.querySelectorAll("article[data-artist]:not([hidden])").length;
      section.hidden = visible === 0;
      visibleTotal += visible;
    });

    noResults.hidden = visibleTotal > 0;
  };

  const resetFilters = () => {
    dateFilter.value = "all";
    artistFilter.value = "all";
    applyFilters();
  };

  dateFilter.addEventListener("change", applyFilters);
  artistFilter.addEventListener("change", applyFilters);

  if (resetButton) resetButton.addEventListener("click", resetFilters);

  // Un clic sur un lien du menu vers une section réinitialise d'abord les filtres,
  // puis le navigateur défile vers la section devenue visible
  document.querySelectorAll(".nav-list a").forEach((link) => {
    link.addEventListener("click", () => {
      if (link.getAttribute("href").includes("#")) resetFilters();
    });
  });
}
