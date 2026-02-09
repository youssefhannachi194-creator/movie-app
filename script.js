// ==========================
// Mock Data with Real Posters
// ==========================
const featuredData = [
  {
    id: "f1",
    title: "Midnight City",
    type: "Movie",
    year: 2010,
    rating: 4.7,
    duration: "2h 28m",
    genres: ["Action", "Sci-fi"],
    description:
      "A skilled thief enters dreams to steal secrets, but a final job could change everything.",
    poster: "https://image.tmdb.org/t/p/w500/qmDpIHrmpJINaRKAfWQfftjCdyi.jpg", // Inception
  },
  {
    id: "f2",
    title: "Neon Alley",
    type: "TV Show",
    year: 2016,
    rating: 4.6,
    duration: "5 Seasons",
    genres: ["Crime", "Thriller"],
    description:
      "A group of kids uncover a supernatural mystery in a small neon-lit town.",
    poster: "https://image.tmdb.org/t/p/w500/x2LSRK2Cm7MZhjluni1msVJ3wDF.jpg", // Stranger Things
  },
  {
    id: "f3",
    title: "Broken Skyline",
    type: "Movie",
    year: 2014,
    rating: 4.9,
    duration: "1h 49m",
    genres: ["Drama"],
    description:
      "An architect struggles to rebuild his city and his life after a devastating tragedy.",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg", // Interstellar
  },
];

const mediaData = [
  // Movies
  {
    id: "m1",
    title: "Pulse Runner",
    type: "movie",
    year: 1999,
    rating: 4.5,
    duration: "2h 16m",
    genres: ["Action", "Sci-fi"],
    poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg", // The Matrix
    description:
      "A hacker discovers a shocking truth about reality and his role in a hidden war.",
  },
  {
    id: "m2",
    title: "Silver Echoes",
    type: "movie",
    year: 2008,
    rating: 4.2,
    duration: "2h 32m",
    genres: ["Drama"],
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg", // The Dark Knight
    description:
      "A vigilante faces his greatest rival as chaos descends on a fragile city.",
  },
  {
    id: "m3",
    title: "Pixel Hearts",
    type: "movie",
    year: 2010,
    rating: 4.0,
    duration: "1h 52m",
    genres: ["Comedy", "Romance"],
    poster: "https://image.tmdb.org/t/p/w500/pU1ULUq8D3iRxl1fdX2lZIzdHuI.jpg", // Scott Pilgrim
    description:
      "A slacker musician must battle the seven evil exes of his new girlfriend.",
  },
  {
    id: "m4",
    title: "Starlight Protocol",
    type: "movie",
    year: 2014,
    rating: 4.8,
    duration: "2h 49m",
    genres: ["Sci-fi"],
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg", // Interstellar
    description:
      "A pilot travels through a wormhole in search of a new home for humanity.",
  },

  // TV Shows
  {
    id: "t1",
    title: "Neon Alley",
    type: "tv",
    year: 2016,
    rating: 4.6,
    duration: "4 Seasons",
    genres: ["Crime", "Thriller"],
    poster: "https://image.tmdb.org/t/p/w500/x2LSRK2Cm7MZhjluni1msVJ3wDF.jpg", // Stranger Things
    description:
      "A group of kids discover dark secrets and stranger forces lurking beneath their town.",
  },
  {
    id: "t2",
    title: "Parallel Lines",
    type: "tv",
    year: 2016,
    rating: 4.4,
    duration: "3 Seasons",
    genres: ["Sci-fi", "Drama"],
    poster: "https://image.tmdb.org/t/p/w500/rQGBjWNveVeF8f2PGRtS85w9o9r.jpg", // Westworld
    description:
      "In a futuristic park, artificial beings begin to question their reality.",
  },
  {
    id: "t3",
    title: "The Quiet Crowd",
    type: "tv",
    year: 2020,
    rating: 4.1,
    duration: "1 Season",
    genres: ["Drama"],
    poster: "https://image.tmdb.org/t/p/w500/4XddcRDtnNjYmLRMYpbrhFxsbuq.jpg", // The Queen's Gambit
    description:
      "A young prodigy discovers an extraordinary talent that reshapes her world.",
  },
];

const categories = [
  "All",
  "Action",
  "Drama",
  "Sci-fi",
  "Comedy",
  "Crime",
  "Romance",
];

// ==========================
// DOM Helpers
// ==========================
const qs = (selector, scope = document) => scope.querySelector(selector);
const qsa = (selector, scope = document) =>
  Array.from(scope.querySelectorAll(selector));

// ==========================
// Render Functions
// ==========================
function renderFeaturedSlider() {
  const slider = qs("#featuredSlider");
  if (!slider) return;

  slider.innerHTML = featuredData
    .map(
      (item) => `
      <div class="slider__item">
        <article class="slider-card" data-open-detail="${item.id}" tabindex="0">
          <div class="slider-card__poster"
               style="background-image:url('${item.poster}')"></div>
          <div class="slider-card__body">
            <p class="slider-card__eyebrow">${item.type} • ${item.year}</p>
            <h3 class="slider-card__title">${item.title}</h3>
            <p class="slider-card__meta">
              <span><i class="fa-solid fa-star"></i> ${item.rating.toFixed(1)}</span>
              <span>•</span>
              <span>${item.duration}</span>
            </p>
            <p class="slider-card__description">
              ${item.description}
            </p>
            <div class="slider-card__tags">
              ${item.genres
                .map((g) => `<span class="slider-card__tag">${g}</span>`)
                .join("")}
            </div>
            <div class="slider-card__actions">
              <button class="btn btn--primary btn--small" data-open-detail="${item.id}">
                <i class="fa-solid fa-circle-play"></i> Details
              </button>
              <button class="btn btn--ghost btn--small" data-watchlist-toggle="${item.id}">
                <i class="fa-solid fa-plus"></i> Watchlist
              </button>
            </div>
          </div>
        </article>
      </div>
    `,
    )
    .join("");
}

function renderCategoryFilters() {
  const wrapper = qs("#categoryFilters");
  if (!wrapper) return;

  wrapper.innerHTML = categories
    .map(
      (cat, idx) => `
        <button
          class="chip ${idx === 0 ? "chip--active" : ""}"
          data-category="${cat.toLowerCase()}"
          aria-pressed="${idx === 0 ? "true" : "false"}"
        >
          ${cat}
        </button>
      `,
    )
    .join("");
}

function createMediaCardHTML(item) {
  const [primaryGenre] = item.genres;
  const typeLabel = item.type === "movie" ? "Movie" : "TV";
  return `
    <article
      class="media-card"
      data-id="${item.id}"
      data-open-detail="${item.id}"
      tabindex="0"
      aria-label="${item.title} ${typeLabel}"
    >
      <div
        class="media-card__poster"
        style="background-image:url('${item.poster}')"
      >
        <span class="media-card__badge">${typeLabel}</span>
        <span class="media-card__rating"><i class="fa-solid fa-star"></i> ${item.rating.toFixed(1)}</span>
      </div>
      <div class="media-card__body">
        <h3 class="media-card__title">${item.title}</h3>
        <p class="media-card__meta">
          ${item.year} • ${item.duration}${primaryGenre ? " • " + primaryGenre : ""}
        </p>
        <div class="media-card__tags">
          ${item.genres
            .slice(0, 3)
            .map((g) => `<span class="media-card__tag">${g}</span>`)
            .join("")}
        </div>
      </div>
    </article>
  `;
}

function renderMoviesGrid(
  typeFilter = "all",
  categoryFilter = "all",
  searchTerm = "",
  minRating = 0,
) {
  const grid = qs("#moviesGrid");
  if (!grid) return;

  const cleanedSearch = searchTerm.trim().toLowerCase();

  const filtered = mediaData.filter((item) => {
    if (item.type !== "movie") return false;

    const byType =
      typeFilter === "all"
        ? true
        : item.genres.some((g) => g.toLowerCase().includes(typeFilter));
    const byCategory =
      categoryFilter === "all"
        ? true
        : item.genres.some((g) => g.toLowerCase() === categoryFilter);
    const byRating = item.rating >= minRating;

    const bySearch =
      !cleanedSearch ||
      item.title.toLowerCase().includes(cleanedSearch) ||
      item.genres.some((g) => g.toLowerCase().includes(cleanedSearch));

    return byType && byCategory && byRating && bySearch;
  });

  if (!filtered.length) {
    grid.innerHTML = `<p style="color: var(--text-muted); font-size: 0.9rem;">No movies match your filters yet.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(createMediaCardHTML).join("");
}

function renderTvGrid(searchTerm = "", minRating = 0) {
  const grid = qs("#tvGrid");
  if (!grid) return;

  const cleanedSearch = searchTerm.trim().toLowerCase();

  const filtered = mediaData.filter((item) => {
    if (item.type !== "tv") return false;

    const byRating = item.rating >= minRating;
    const bySearch =
      !cleanedSearch ||
      item.title.toLowerCase().includes(cleanedSearch) ||
      item.genres.some((g) => g.toLowerCase().includes(cleanedSearch));

    return byRating && bySearch;
  });

  if (!filtered.length) {
    grid.innerHTML = `<p style="color: var(--text-muted); font-size: 0.9rem;">No TV shows match your filters yet.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(createMediaCardHTML).join("");
}

function renderTopRatedGrid(minRating = 4) {
  const grid = qs("#topRatedGrid");
  if (!grid) return;

  const filtered = mediaData.filter((item) => item.rating >= minRating);

  if (!filtered.length) {
    grid.innerHTML = `<p style="color: var(--text-muted); font-size: 0.9rem;">No titles found above this rating.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(createMediaCardHTML).join("");
}

// ==========================
// Slider Controls
// ==========================
function setupSliderControls() {
  const slider = qs("#featuredSlider");
  const prevBtn = qs("#featuredPrev");
  const nextBtn = qs("#featuredNext");

  if (!slider || !prevBtn || !nextBtn) return;

  const scrollByAmount = () => slider.clientWidth * 0.7;

  prevBtn.addEventListener("click", () => {
    slider.scrollBy({ left: -scrollByAmount(), behavior: "smooth" });
  });

  nextBtn.addEventListener("click", () => {
    slider.scrollBy({ left: scrollByAmount(), behavior: "smooth" });
  });
}

// ==========================
// Navbar
// ==========================
function setupNavbar() {
  const toggle = qs("#navToggle");
  const list = qs("#navList");
  const links = qsa(".nav__link");

  if (toggle && list) {
    toggle.addEventListener("click", () => {
      list.classList.toggle("nav__list--open");
    });

    links.forEach((link) => {
      link.addEventListener("click", () => {
        list.classList.remove("nav__list--open");
      });
    });
  }

  const sections = qsa("main section[id]");

  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 120;
    let activeId = "home";

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const bottom = top + rect.height;

      if (scrollPos >= top && scrollPos < bottom) {
        activeId = section.id;
      }
    });

    links.forEach((link) => {
      const href = link.getAttribute("href");
      const id = href ? href.replace("#", "") : "";
      link.classList.toggle("nav__link--active", id === activeId);
    });
  });
}

// ==========================
// Scroll Reveal Animations
// ==========================
function setupScrollReveal() {
  const revealEls = qsa(".reveal");

  if (!("IntersectionObserver" in window) || !revealEls.length) {
    revealEls.forEach((el) => el.classList.add("reveal--visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal--visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
    },
  );

  revealEls.forEach((el) => observer.observe(el));
}

// ==========================
// Filters & Search
// ==========================
let state = {
  movieTypeFilter: "all",
  categoryFilter: "all",
  searchTerm: "",
  minRating: 4,
};

function renderAllMediaGrids() {
  const { movieTypeFilter, categoryFilter, searchTerm, minRating } = state;
  renderMoviesGrid(movieTypeFilter, categoryFilter, searchTerm, minRating);
  renderTvGrid(searchTerm, minRating);
  renderTopRatedGrid(minRating);
}

function setupMovieTypeChips() {
  const chips = qsa("[data-type-filter]");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const value = chip.getAttribute("data-type-filter") ?? "all";
      state.movieTypeFilter = value;

      chips.forEach((c) => c.classList.remove("chip--active"));
      chip.classList.add("chip--active");

      renderAllMediaGrids();
    });
  });
}

function setupCategoryFilters() {
  const container = qs("#categoryFilters");
  if (!container) return;

  container.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-category]");
    if (!btn) return;

    const value = btn.getAttribute("data-category") ?? "all";
    state.categoryFilter = value;

    qsa("[data-category]", container).forEach((c) => {
      c.classList.toggle("chip--active", c === btn);
      c.setAttribute("aria-pressed", c === btn ? "true" : "false");
    });

    renderAllMediaGrids();
  });
}

function setupCategoryCards() {
  const cards = qsa(".category-card[data-category-card]");
  if (!cards.length) return;

  const filtersContainer = qs("#categoryFilters");

  const activateCategory = (value) => {
    state.categoryFilter = value;

    if (filtersContainer) {
      const targetChip = filtersContainer.querySelector(
        `[data-category="${value}"]`,
      );
      const allChips = qsa("[data-category]", filtersContainer);
      allChips.forEach((chip) => {
        const isActive = chip === targetChip;
        chip.classList.toggle("chip--active", isActive);
        chip.setAttribute("aria-pressed", isActive ? "true" : "false");
      });
    }

    renderAllMediaGrids();

    const moviesSection = qs("#movies");
    if (moviesSection) {
      moviesSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  cards.forEach((card) => {
    const value = card.getAttribute("data-category-card");
    if (!value) return;

    card.addEventListener("click", () => activateCategory(value));

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activateCategory(value);
      }
    });
  });
}

function setupRatingFilter() {
  const slider = qs("#ratingRange");
  const label = qs("#ratingValue");
  if (!slider || !label) return;

  const update = () => {
    const val = parseFloat(slider.value);
    state.minRating = val;
    label.textContent = val.toFixed(1);
    slider.setAttribute("aria-valuenow", String(val));
    renderAllMediaGrids();
  };

  slider.addEventListener("input", update);
}

function setupSearch() {
  const form = qs("#searchForm");
  const input = qs("#searchInput");
  if (!form || !input) return;

  const applySearch = () => {
    state.searchTerm = input.value || "";
    renderAllMediaGrids();
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    applySearch();
  });

  input.addEventListener("input", () => {
    clearTimeout(input._debounceTimeout);
    input._debounceTimeout = setTimeout(applySearch, 220);
  });
}

// ==========================
// Modal & Interactivity
// ==========================
const watchlist = new Set();

function setupModalAndCards() {
  const modal = qs("#detailModal");
  const backdrop = qs("#modalBackdrop");
  const closeBtn = qs("#modalClose");
  const watchBtn = qs("#modalWatchBtn");

  if (!modal || !backdrop || !closeBtn || !watchBtn) return;

  const openModal = (id) => {
    const item =
      featuredData.find((f) => f.id === id) ||
      mediaData.find((m) => m.id === id);
    if (!item) return;

    const modalPoster = qs("#modalPoster");
    const modalType = qs("#modalType");
    const modalTitle = qs("#modalTitle");
    const modalMeta = qs("#modalMeta");
    const modalDescription = qs("#modalDescription");
    const modalTags = qs("#modalTags");

    if (modalPoster) {
      modalPoster.style.backgroundImage = `url('${item.poster}')`;
    }

    if (modalType) {
      const typeLabel =
        item.type === "movie" || item.type === "Movie"
          ? "Movie"
          : item.type === "tv" || item.type === "TV Show"
            ? "TV Show"
            : item.type;
      modalType.textContent = `${typeLabel} • ${item.year}`;
    }

    if (modalTitle) modalTitle.textContent = item.title;
    if (modalMeta)
      modalMeta.textContent = `${item.duration} • Rating ${item.rating.toFixed(1)}`;

    if (modalDescription) {
      modalDescription.textContent =
        item.description ||
        "No description available. In a real app, this would be fetched from an API like TMDB.";
    }

    if (modalTags) {
      modalTags.innerHTML = (item.genres || [])
        .map((g) => `<span class="modal__tag">${g}</span>`)
        .join("");
    }

    modal.classList.add("modal--open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    watchBtn.dataset.currentId = item.id;
  };

  const closeModal = () => {
    modal.classList.remove("modal--open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    delete watchBtn.dataset.currentId;
  };

  backdrop.addEventListener("click", closeModal);
  closeBtn.addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Global click handler for cards, detail buttons, watchlist
  document.addEventListener("click", (e) => {
    const detailEl = e.target.closest("[data-open-detail]");
    if (detailEl) {
      const id = detailEl.getAttribute("data-open-detail");
      if (id) openModal(id);
      return;
    }

    const watchEl = e.target.closest("[data-watchlist-toggle]");
    if (watchEl) {
      const id = watchEl.getAttribute("data-watchlist-toggle");
      if (!id) return;
      toggleWatchlist(id);
    }
  });

  // Keyboard access for cards / slider cards
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const target = e.target;
    if (!target.matches("[data-open-detail]")) return;
    e.preventDefault();
    const id = target.getAttribute("data-open-detail");
    if (id) openModal(id);
  });

  // Modal "Watch Now" feedback
  watchBtn.addEventListener("click", () => {
    const id = watchBtn.dataset.currentId;
    if (!id) return;
    toggleWatchlist(id);
  });
}

function toggleWatchlist(id) {
  if (watchlist.has(id)) {
    watchlist.delete(id);
  } else {
    watchlist.add(id);
  }

  // Update any watchlist buttons for this id
  qsa(`[data-watchlist-toggle="${id}"]`).forEach((btn) => {
    const inList = watchlist.has(id);
    btn.innerHTML = inList
      ? '<i class="fa-solid fa-check"></i> In Watchlist'
      : '<i class="fa-solid fa-plus"></i> Watchlist';
  });
}

// ==========================
// Footer
// ==========================
function setupFooterYear() {
  const span = document.getElementById("year");
  if (!span) return;
  span.textContent = new Date().getFullYear();
}

// ==========================
// Init
// ==========================
document.addEventListener("DOMContentLoaded", () => {
  renderFeaturedSlider();
  renderCategoryFilters();
  renderAllMediaGrids();
  setupSliderControls();
  setupNavbar();
  setupScrollReveal();
  setupMovieTypeChips();
  setupCategoryFilters();
  setupCategoryCards();
  setupRatingFilter();
  setupSearch();
  setupModalAndCards();
  setupFooterYear();
});
