(() => {
  "use strict";

  const DESTINATIONS = [
    {
      id: "amalfi",
      name: "Amalfi Coast",
      country: "Italy",
      region: "Mediterranean · Europe",
      style: "Coastal",
      image: "assets/hero-coast.svg",
      summary: "Cliffside lemon groves, pastel fishing harbors, and warm limestone paths above the Tyrrhenian Sea.",
      season: "May – June, Sep",
      duration: "7 Days",
      dish: "Scialatielli ai Frutti di Mare",
      flightBase: 780,
      dailyStay: 185,
      dailyFood: 75,
      dailyActivity: 55,
      keywords: "italy sea cliff boat lemon coastal europe",
      itinerary: [
        "Arrive in Salerno, take the coastal ferry to Positano, and walk the quiet upper lanes at dusk.",
        "Hike the Path of the Gods from Bomerano to Nocelle before lingering over grilled catch in Praiano.",
        "Morning boat charter along sea grottos followed by an afternoon tasting in a Ravello lemon orchard.",
        "Visit Villa Cimbrone gardens at opening hour and take a slow espresso overlooking the gulf."
      ]
    },
    {
      id: "kyoto",
      name: "Kyoto & Uji",
      country: "Japan",
      region: "Kansai · Asia",
      style: "Culture",
      image: "assets/dest-kyoto.svg",
      summary: "Lantern-lit wooden machiya lanes, moss temple gardens, and stone-milled matcha tea houses.",
      season: "Mar – Apr, Nov",
      duration: "8 Days",
      dish: "Yudofu & Uji Matcha",
      flightBase: 1050,
      dailyStay: 165,
      dailyFood: 65,
      dailyActivity: 48,
      keywords: "japan temple tea blossom lantern culture asia",
      itinerary: [
        "Dawn stroll through Fushimi Inari's upper forest trails before breakfast along the Kamo River.",
        "Cycle the Philosopher's Path between hidden Zen sub-temples and ceramic workshops.",
        "Local train south to Uji for a traditional tea farm tour and riverfront ryokan dinner.",
        "Evening lantern walk through Higashiyama and Gion's historic timber townhouses."
      ]
    },
    {
      id: "alps",
      name: "Engadin & Alps",
      country: "Switzerland",
      region: "Graubünden · Europe",
      style: "Alpine",
      image: "assets/dest-alps.svg",
      summary: "Mirror-still emerald lakes, panoramic mountain rail passes, and timber alpine refuges.",
      season: "Jun – Sep, Dec – Feb",
      duration: "6 Days",
      dish: "Capuns & Alpine Cheese",
      flightBase: 860,
      dailyStay: 220,
      dailyFood: 90,
      dailyActivity: 75,
      keywords: "switzerland mountain train snow lake hiking alpine rail",
      itinerary: [
        "Board the Bernina Express across stone viaducts and high glacial passes into the Engadin valley.",
        "Morning hike around Lake Sils with a picnic of mountain rye bread and aged alpine cheese.",
        "Cable car ascent to a panoramic ridge trail followed by a wood-fired sauna by the lake.",
        "Explore historic stone villages in Guarda and return via scenic regional rail."
      ]
    },
    {
      id: "marrakech",
      name: "Marrakech & Atlas",
      country: "Morocco",
      region: "North Africa",
      style: "Desert",
      image: "assets/dest-marrakech.svg",
      summary: "Scented cedar courtyards, geometric zellige fountains, and rose-tinted Atlas foothill trails.",
      season: "Mar – May, Oct – Nov",
      duration: "6 Days",
      dish: "Slow-Braised Lamb Tagine",
      flightBase: 740,
      dailyStay: 135,
      dailyFood: 45,
      dailyActivity: 50,
      keywords: "morocco riad courtyard desert market mint tea africa",
      itinerary: [
        "Settle into a quiet medina riad with mint tea under orange trees before exploring Ben Youssef.",
        "Guided spice and textile walk through artisan copper and natural-dye workshops.",
        "Day journey into the High Atlas valleys for walnut-grove lunches with Berber hosts.",
        "Late afternoon botanical garden visit and rooftop dinner overlooking the terracotta skyline."
      ]
    },
    {
      id: "iceland",
      name: "Snæfellsnes & Highlands",
      country: "Iceland",
      region: "North Atlantic",
      style: "Nordic",
      image: "assets/dest-iceland.svg",
      summary: "Basalt sea stacks, geothermal hot springs, and aurora-lit winter skies over quiet fjords.",
      season: "Sep – Mar (Aurora), Jun – Aug",
      duration: "7 Days",
      dish: "Arctic Char & Rye Bread",
      flightBase: 790,
      dailyStay: 195,
      dailyFood: 85,
      dailyActivity: 80,
      keywords: "iceland aurora northern lights fjord cabin geothermal nordic",
      itinerary: [
        "Pick up a winter-ready 4x4 and follow the coastal ring road past mossy lava fields.",
        "Walk black-sand basalt beaches at Arnarstapi and warm up in coastal geothermal baths.",
        "Glacier lagoon boat excursion and late-night aurora watch from an isolated timber cabin.",
        "Soak in Reykjanes mineral waters and enjoy bakery cardamom buns in Reykjavik."
      ]
    },
    {
      id: "patagonia",
      name: "Torres del Paine",
      country: "Chile",
      region: "Patagonia · South America",
      style: "Wilderness",
      image: "assets/dest-patagonia.svg",
      summary: "Granite spires glowing pink at sunrise, turquoise glacial lakes, and wind-swept southern steppe.",
      season: "Nov – Mar",
      duration: "9 Days",
      dish: "Patagonian Lamb & Calafate",
      flightBase: 1180,
      dailyStay: 175,
      dailyFood: 60,
      dailyActivity: 85,
      keywords: "chile glacier granite mountains hiking trek wilderness south america",
      itinerary: [
        "Fly to Punta Arenas and drive north across golden pampas spotted with wild guanacos.",
        "Sunrise trek to Mirador Base Las Torres with views of granite spires above the glacial tarn.",
        "Catamaran crossing over Lago Pehoé into the French Valley beechwood forest.",
        "Kayak past floating blue icebergs along Grey Glacier before an estancia farewell dinner."
      ]
    }
  ];

  const EXPERIENCES = {
    rail: {
      badge: "Slow Transit",
      title: "Across Mountain Passes by Panorama Train",
      desc: "Skip regional flights and watch valleys give way to snow-dusted peaks from wide observation windows. Ideal for linking Zermatt, St. Moritz, and lakeside villages in unhurried comfort.",
      highlights: [
        "Reserve window seats on morning departures for crisp alpine light",
        "Pack a compact daypack—station luggage transfers handle the rest",
        "Pair regional rail passes with wooden ferry hops across quiet lakes"
      ],
      image: "assets/dest-alps.svg",
      alt: "Scenic mountain lake and alpine peaks"
    },
    culinary: {
      badge: "Local Kitchens",
      title: "Market Mornings & Courtyard Tables",
      desc: "Follow harvest calendars rather than tourist strips: taste hand-rolled pasta above the Mediterranean, stone-milled Uji tea in Kyoto, and saffron tagines inside Marrakech riads.",
      highlights: [
        "Start at neighborhood produce markets before 9:00 AM",
        "Book small family-run cooking mornings instead of tasting menus",
        "Ask bakers and fishmongers where they eat on their day off"
      ],
      image: "assets/dest-marrakech.svg",
      alt: "Moroccan courtyard with tiled pool and warm terracotta archways"
    },
    eco: {
      badge: "Wilderness Stays",
      title: "Off-Grid Cabins & Solar Refuges",
      desc: "Wake up inside trailheads and coastal fjords in low-impact timber lodges powered by hydro and solar energy—built to leave the surrounding landscape untouched.",
      highlights: [
        "Stay 3+ nights in one valley to cut transit emissions and deepen rest",
        "Support locally owned refuges using regional stone and timber",
        "Trade packed schedules for dawn wildlife walks and dark-sky stargazing"
      ],
      image: "assets/dest-iceland.svg",
      alt: "Nordic cabin beneath glowing green aurora borealis and dark mountains"
    }
  };

  const TIER_FACTORS = {
    explorer: { label: "Explorer", flight: 0.85, stay: 0.65, food: 0.72, activity: 0.75 },
    boutique: { label: "Boutique", flight: 1.0, stay: 1.0, food: 1.0, activity: 1.0 },
    luxury: { label: "Luxury", flight: 1.55, stay: 1.95, food: 1.6, activity: 1.7 }
  };

  const STORAGE_SAVED = "meridian_saved_v1";
  const STORAGE_CHECKLIST = "meridian_checklist_v1";

  const state = {
    search: "",
    style: "all",
    savedIds: loadJson(STORAGE_SAVED, ["kyoto"]),
    plannerDestId: "amalfi",
    days: 7,
    travelers: 2,
    tier: "boutique",
    modalDestId: null
  };

  // DOM References
  const gridEl = document.getElementById("destinations-grid");
  const emptyEl = document.getElementById("empty-state");
  const searchEl = document.getElementById("destination-search");
  const styleFilterEl = document.getElementById("style-filters");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");
  const savedCountEl = document.getElementById("saved-count");
  const savedChipsEl = document.getElementById("saved-chips");
  const clearSavedBtn = document.getElementById("clear-saved-btn");

  const plannerDestEl = document.getElementById("planner-destination");
  const plannerDaysEl = document.getElementById("planner-days");
  const daysOutputEl = document.getElementById("days-output");
  const travelersDecBtn = document.getElementById("travelers-dec");
  const travelersIncBtn = document.getElementById("travelers-inc");
  const travelersOutputEl = document.getElementById("travelers-output");
  const tierSelectorEl = document.getElementById("tier-selector");

  const summaryTotalEl = document.getElementById("summary-total");
  const summaryPerPersonEl = document.getElementById("summary-per-person");
  const summaryContextEl = document.getElementById("summary-context");
  const costFlightsEl = document.getElementById("cost-flights");
  const costStaysEl = document.getElementById("cost-stays");
  const costDiningEl = document.getElementById("cost-dining");
  const costActivitiesEl = document.getElementById("cost-activities");
  const barFlightsEl = document.getElementById("bar-flights");
  const barStaysEl = document.getElementById("bar-stays");
  const barDiningEl = document.getElementById("bar-dining");
  const barActivitiesEl = document.getElementById("bar-activities");
  const copyPlanBtn = document.getElementById("copy-plan-btn");
  const copyStatusEl = document.getElementById("copy-status");

  const modalEl = document.getElementById("itinerary-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalPlanBtn = document.getElementById("modal-plan-btn");
  const modalSaveBtn = document.getElementById("modal-save-btn");

  let lastFocusedEl = null;

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  function formatMoney(amount) {
    return "$" + Math.round(amount).toLocaleString("en-US");
  }

  function getDestination(id) {
    return DESTINATIONS.find((d) => d.id === id) || DESTINATIONS[0];
  }

  // =========================================================================
  // Destinations Rendering & Filtering
  // =========================================================================

  function renderDestinations() {
    const query = state.search.trim().toLowerCase();
    const filtered = DESTINATIONS.filter((dest) => {
      const matchesStyle = state.style === "all" || dest.style === state.style;
      const haystack = `${dest.name} ${dest.country} ${dest.region} ${dest.style} ${dest.keywords}`.toLowerCase();
      const matchesQuery = !query || haystack.includes(query);
      return matchesStyle && matchesQuery;
    });

    gridEl.innerHTML = "";
    emptyEl.classList.toggle("hidden", filtered.length > 0);

    filtered.forEach((dest) => {
      const isSaved = state.savedIds.includes(dest.id);
      const dailyEst = dest.dailyStay + dest.dailyFood + dest.dailyActivity;

      const card = document.createElement("article");
      card.className = "dest-card";
      card.innerHTML = `
        <div class="dest-thumb">
          <img src="${dest.image}" alt="${dest.name}, ${dest.country}" loading="lazy" />
          <span class="dest-tag">${dest.style}</span>
          <button
            type="button"
            class="save-btn ${isSaved ? "saved" : ""}"
            data-save-id="${dest.id}"
            aria-label="${isSaved ? "Remove from saved" : "Save"} ${dest.name}"
            aria-pressed="${isSaved}"
          >${isSaved ? "♥" : "♡"}</button>
        </div>
        <div class="dest-body">
          <p class="dest-region">${dest.region}</p>
          <h3 class="dest-title">${dest.name}, ${dest.country}</h3>
          <p class="dest-desc">${dest.summary}</p>
          <div class="dest-meta">
            <span>${dest.season} · ${dest.duration}</span>
            <span class="dest-price">~${formatMoney(dailyEst)}/day</span>
          </div>
          <div class="dest-actions">
            <button type="button" class="btn btn-secondary" data-open-id="${dest.id}">Explore Itinerary</button>
          </div>
        </div>
      `;
      gridEl.appendChild(card);
    });
  }

  function toggleSaved(id) {
    if (state.savedIds.includes(id)) {
      state.savedIds = state.savedIds.filter((item) => item !== id);
    } else {
      state.savedIds = [...state.savedIds, id];
    }
    saveJson(STORAGE_SAVED, state.savedIds);
    syncSavedUI();
  }

  function syncSavedUI() {
    savedCountEl.textContent = String(state.savedIds.length);
    renderDestinations();
    renderSavedChips();

    if (state.modalDestId) {
      const saved = state.savedIds.includes(state.modalDestId);
      modalSaveBtn.textContent = saved ? "Saved ✓" : "Save to Shortlist";
    }
  }

  function renderSavedChips() {
    savedChipsEl.innerHTML = "";
    if (state.savedIds.length === 0) {
      savedChipsEl.innerHTML = '<p class="muted-note">Bookmark destinations above to compare them here.</p>';
      return;
    }

    state.savedIds.forEach((id) => {
      const dest = getDestination(id);
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "saved-chip";
      chip.textContent = `${dest.name} ↗`;
      chip.title = `Estimate budget for ${dest.name}`;
      chip.addEventListener("click", () => {
        state.plannerDestId = dest.id;
        plannerDestEl.value = dest.id;
        updateBudget();
      });
      savedChipsEl.appendChild(chip);
    });
  }

  // =========================================================================
  // Signature Experiences Tabs
  // =========================================================================

  function initExperienceTabs() {
    const tabBtns = document.querySelectorAll(".tab-btn");
    const badgeEl = document.getElementById("exp-badge");
    const titleEl = document.getElementById("exp-title");
    const descEl = document.getElementById("exp-desc");
    const listEl = document.getElementById("exp-highlights");
    const imgEl = document.getElementById("exp-img");

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.exp;
        const data = EXPERIENCES[key];
        if (!data) return;

        tabBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });

        badgeEl.textContent = data.badge;
        titleEl.textContent = data.title;
        descEl.textContent = data.desc;
        imgEl.src = data.image;
        imgEl.alt = data.alt;
        listEl.innerHTML = data.highlights.map((item) => `<li>${item}</li>`).join("");
      });
    });
  }

  // =========================================================================
  // Trip Planner & Budget Estimator
  // =========================================================================

  function populatePlannerSelect() {
    plannerDestEl.innerHTML = DESTINATIONS.map(
      (dest) => `<option value="${dest.id}">${dest.name}, ${dest.country}</option>`
    ).join("");
    plannerDestEl.value = state.plannerDestId;
  }

  function calculateBudget() {
    const dest = getDestination(state.plannerDestId);
    const tier = TIER_FACTORS[state.tier];
    const nights = Math.max(1, state.days - 1);
    const rooms = Math.ceil(state.travelers / 2);

    const flights = dest.flightBase * tier.flight * state.travelers;
    const stays = dest.dailyStay * tier.stay * nights * rooms;
    const dining = dest.dailyFood * tier.food * state.days * state.travelers;
    const activities = dest.dailyActivity * tier.activity * state.days * state.travelers;
    const total = flights + stays + dining + activities;

    return { dest, tier, flights, stays, dining, activities, total };
  }

  function updateBudget() {
    const { dest, tier, flights, stays, dining, activities, total } = calculateBudget();

    daysOutputEl.textContent = String(state.days);
    travelersOutputEl.textContent = String(state.travelers);
    summaryTotalEl.textContent = formatMoney(total);
    summaryPerPersonEl.textContent = `${formatMoney(total / state.travelers)} / person`;
    summaryContextEl.textContent = `${state.days} days in ${dest.name}, ${dest.country} · ${state.travelers} ${
      state.travelers === 1 ? "traveler" : "travelers"
    } · ${tier.label} tier`;

    costFlightsEl.textContent = formatMoney(flights);
    costStaysEl.textContent = formatMoney(stays);
    costDiningEl.textContent = formatMoney(dining);
    costActivitiesEl.textContent = formatMoney(activities);

    barFlightsEl.style.width = `${(flights / total) * 100}%`;
    barStaysEl.style.width = `${(stays / total) * 100}%`;
    barDiningEl.style.width = `${(dining / total) * 100}%`;
    barActivitiesEl.style.width = `${(activities / total) * 100}%`;
  }

  function initPlannerControls() {
    populatePlannerSelect();
    updateBudget();

    plannerDestEl.addEventListener("change", () => {
      state.plannerDestId = plannerDestEl.value;
      updateBudget();
    });

    plannerDaysEl.addEventListener("input", () => {
      state.days = Number(plannerDaysEl.value);
      updateBudget();
    });

    travelersDecBtn.addEventListener("click", () => {
      if (state.travelers > 1) {
        state.travelers -= 1;
        updateBudget();
      }
    });

    travelersIncBtn.addEventListener("click", () => {
      if (state.travelers < 8) {
        state.travelers += 1;
        updateBudget();
      }
    });

    tierSelectorEl.querySelectorAll(".tier-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tier = btn.dataset.tier;
        tierSelectorEl.querySelectorAll(".tier-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-checked", String(active));
        });
        updateBudget();
      });
    });

    clearSavedBtn.addEventListener("click", () => {
      state.savedIds = [];
      saveJson(STORAGE_SAVED, state.savedIds);
      syncSavedUI();
    });

    copyPlanBtn.addEventListener("click", async () => {
      const { dest, tier, flights, stays, dining, activities, total } = calculateBudget();
      const text = [
        `Meridian Trip Estimate: ${dest.name}, ${dest.country}`,
        `Duration: ${state.days} days | Travelers: ${state.travelers} | Tier: ${tier.label}`,
        `Estimated Total: ${formatMoney(total)} (${formatMoney(total / state.travelers)} per person)`,
        `- Flights & Transit: ${formatMoney(flights)}`,
        `- Stays: ${formatMoney(stays)}`,
        `- Dining: ${formatMoney(dining)}`,
        `- Experiences: ${formatMoney(activities)}`
      ].join("\n");

      try {
        await navigator.clipboard.writeText(text);
        copyStatusEl.textContent = "Summary copied to clipboard!";
      } catch {
        copyStatusEl.textContent = `Total: ${formatMoney(total)} (${dest.name})`;
      }

      setTimeout(() => {
        copyStatusEl.textContent = "";
      }, 3200);
    });
  }

  // =========================================================================
  // Itinerary Modal
  // =========================================================================

  function openModal(id) {
    const dest = getDestination(id);
    state.modalDestId = dest.id;
    lastFocusedEl = document.activeElement;

    document.getElementById("modal-img").src = dest.image;
    document.getElementById("modal-img").alt = `${dest.name}, ${dest.country}`;
    document.getElementById("modal-badge").textContent = dest.style;
    document.getElementById("modal-region").textContent = dest.region;
    document.getElementById("modal-title").textContent = `${dest.name}, ${dest.country}`;
    document.getElementById("modal-price").textContent = `~${formatMoney(
      dest.dailyStay + dest.dailyFood + dest.dailyActivity
    )} / day`;
    document.getElementById("modal-summary").textContent = dest.summary;
    document.getElementById("modal-season").textContent = dest.season;
    document.getElementById("modal-duration").textContent = dest.duration;
    document.getElementById("modal-dish").textContent = dest.dish;
    document.getElementById("modal-itinerary").innerHTML = dest.itinerary
      .map((step) => `<li>${step}</li>`)
      .join("");

    modalSaveBtn.textContent = state.savedIds.includes(dest.id) ? "Saved ✓" : "Save to Shortlist";
    modalEl.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeModal() {
    modalEl.classList.add("hidden");
    document.body.style.overflow = "";
    state.modalDestId = null;
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function initModal() {
    modalCloseBtn.addEventListener("click", closeModal);
    modalEl.addEventListener("click", (event) => {
      if (event.target === modalEl) closeModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modalEl.classList.contains("hidden")) {
        closeModal();
      }
    });

    modalSaveBtn.addEventListener("click", () => {
      if (state.modalDestId) toggleSaved(state.modalDestId);
    });

    modalPlanBtn.addEventListener("click", () => {
      if (!state.modalDestId) return;
      state.plannerDestId = state.modalDestId;
      plannerDestEl.value = state.modalDestId;
      updateBudget();
      closeModal();
      document.getElementById("planner").scrollIntoView({ behavior: "smooth" });
    });
  }

  // =========================================================================
  // Checklist, Navigation & Newsletter
  // =========================================================================

  function initChecklist() {
    const checkboxes = document.querySelectorAll("#checklist-items input[type='checkbox']");
    const progressEl = document.getElementById("checklist-progress");
    const savedMap = loadJson(STORAGE_CHECKLIST, {});

    function updateProgress() {
      const done = Array.from(checkboxes).filter((cb) => cb.checked).length;
      progressEl.textContent = `${done} / ${checkboxes.length}`;
    }

    checkboxes.forEach((cb) => {
      const key = cb.dataset.check;
      cb.checked = Boolean(savedMap[key]);
      cb.addEventListener("change", () => {
        savedMap[key] = cb.checked;
        saveJson(STORAGE_CHECKLIST, savedMap);
        updateProgress();
      });
    });

    updateProgress();
  }

  function initHeaderAndNewsletter() {
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");

    menuToggle.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    const newsletterForm = document.getElementById("newsletter-form");
    const newsletterEmail = document.getElementById("newsletter-email");
    const newsletterFeedback = document.getElementById("newsletter-feedback");

    newsletterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = newsletterEmail.value.trim();
      if (!email) return;
      newsletterFeedback.textContent = `Subscribed ${email} — watch for our next monthly postcard.`;
      newsletterForm.reset();
    });
  }

  // =========================================================================
  // Initialize Events
  // =========================================================================

  searchEl.addEventListener("input", () => {
    state.search = searchEl.value;
    renderDestinations();
  });

  styleFilterEl.addEventListener("click", (event) => {
    const btn = event.target.closest(".pill");
    if (!btn) return;
    state.style = btn.dataset.style;
    styleFilterEl.querySelectorAll(".pill").forEach((p) => p.classList.toggle("active", p === btn));
    renderDestinations();
  });

  resetFiltersBtn.addEventListener("click", () => {
    state.search = "";
    state.style = "all";
    searchEl.value = "";
    styleFilterEl.querySelectorAll(".pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.style === "all");
    });
    renderDestinations();
  });

  gridEl.addEventListener("click", (event) => {
    const saveBtn = event.target.closest("[data-save-id]");
    if (saveBtn) {
      toggleSaved(saveBtn.dataset.saveId);
      return;
    }

    const openBtn = event.target.closest("[data-open-id]");
    if (openBtn) {
      openModal(openBtn.dataset.openId);
    }
  });

  syncSavedUI();
  initExperienceTabs();
  initPlannerControls();
  initModal();
  initChecklist();
  initHeaderAndNewsletter();
})();
