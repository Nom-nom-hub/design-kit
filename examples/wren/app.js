/* Wren — phone bird log. Sample field data lives in memory and resets on reload. */
(() => {
  "use strict";

  const TODAY = "2026-12-29";

  const PLACES = {
    garden: { id: "garden", name: "Garden feeders", habitat: "Garden", habitatKey: "garden", glyph: "leaf" },
    pond: { id: "pond", name: "Mill pond", habitat: "Water", habitatKey: "water", glyph: "wave" },
    copse: { id: "copse", name: "Oak copse", habitat: "Wood", habitatKey: "wood", glyph: "tree" },
  };
  const PLACE_ORDER = ["garden", "pond", "copse"];
  const FILTER_LABELS = { all: "All", garden: "Garden", water: "Water", wood: "Wood", rare: "Rare" };
  const RARE_SPECIES = new Set(); // No sample species is tagged rare; the Rare filter is the designed empty state.

  const INITIAL_SIGHTINGS = [
    { id: "s1", species: "Great tit", count: 1, place: "copse", date: "2026-12-14", time: "08:10" },
    { id: "s2", species: "Heron", count: 1, place: "pond", date: "2026-12-14", time: "07:45" },
    { id: "s3", species: "Goldfinch", count: 4, place: "garden", date: "2026-12-14", time: "08:30" },
    { id: "s4", species: "Wren", count: 2, place: "garden", date: TODAY, time: "09:42" },
    { id: "s5", species: "Robin", count: 1, place: "pond", date: TODAY, time: "08:55" },
    { id: "s6", species: "Blue tit", count: 3, place: "garden", date: TODAY, time: "08:31" },
  ];

  let sightings = INITIAL_SIGHTINGS.map((item) => ({ ...item }));
  let nextId = 7;
  let demoMinutes = 10 * 60 + 5; // demo clock for new sample sightings: 10:05, then +7 minutes each
  let activeTab = "today";
  let lifeFilter = "all";
  let lifeLoaded = false;
  let lifeLoading = false;
  let lifeTimer = null;
  const revealedSpecies = new Set();
  let formCount = 1;
  let saving = false;
  let toastTimer = null;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const el = {
    panels: { today: $("#panel-today"), life: $("#panel-life"), places: $("#panel-places") },
    tabs: $$("[data-tab]"),
    todayTitle: $("#today-title"),
    lifeTitle: $("#life-title"),
    placesTitle: $("#places-title"),
    todayCount: $("#today-count"),
    todayList: $("#today-list"),
    toast: $("#toast"),
    logOpen: $("#log-open"),
    logForm: $("#log-form"),
    species: $("#species"),
    speciesError: $("#species-error"),
    countMinus: $("#count-minus"),
    countPlus: $("#count-plus"),
    countValue: $("#count-value"),
    place: $("#place"),
    logSave: $("#log-save"),
    logCancel: $("#log-cancel"),
    lifeCount: $("#life-count"),
    lifeBody: $("#life-body"),
    lifeLoading: $("#life-loading"),
    lifeList: $("#life-list"),
    lifeEmpty: $("#life-empty"),
    lifeEmptyTitle: $("#life-empty-title"),
    lifeEmptyBody: $("#life-empty-body"),
    lifeEmptyAction: $("#life-empty-action"),
    filters: $$("[data-habitat]"),
    placesCount: $("#places-count"),
    placesList: $("#places-list"),
  };

  /* ---------- Helpers ---------- */

  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function formatDate(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return `${d} ${MONTHS[m - 1]} ${y}`;
  }

  function formatMinutes(total) {
    const h = Math.floor(total / 60) % 24;
    const m = total % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  }

  function plural(n, word) {
    return n === 1 ? word : `${word}s`;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  function capitalize(value) {
    return value.charAt(0).toUpperCase() + value.slice(1);
  }

  function stampIcon(placeId) {
    const glyph = PLACES[placeId].glyph;
    return `<span class="stamp" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#glyph-${glyph}"></use></svg></span>`;
  }

  function showToast(text) {
    window.clearTimeout(toastTimer);
    el.toast.textContent = "";
    // Re-inserting the text starts the entrance animation again.
    el.toast.textContent = text;
    toastTimer = window.setTimeout(() => {
      el.toast.textContent = "";
    }, 2600);
  }

  /* ---------- Data derivations ---------- */

  function todaySightings() {
    return sightings
      .filter((s) => s.date === TODAY)
      .sort((a, b) => (a.time < b.time ? 1 : a.time > b.time ? -1 : a.id < b.id ? -1 : 1));
  }

  function buildLifeList() {
    const map = new Map();
    for (const s of sightings) {
      const key = s.species.toLowerCase();
      if (!map.has(key)) {
        map.set(key, {
          key,
          species: s.species,
          firstDate: s.date,
          firstTime: s.time,
          lastDate: s.date,
          lastTime: s.time,
          rowCount: 0,
          birds: 0,
          placeBirds: new Map(),
        });
      }
      const entry = map.get(key);
      entry.rowCount += 1;
      entry.birds += s.count;
      entry.placeBirds.set(s.place, (entry.placeBirds.get(s.place) || 0) + s.count);
      if (s.date < entry.firstDate || (s.date === entry.firstDate && s.time < entry.firstTime)) {
        entry.firstDate = s.date;
        entry.firstTime = s.time;
      }
      if (s.date > entry.lastDate || (s.date === entry.lastDate && s.time > entry.lastTime)) {
        entry.lastDate = s.date;
        entry.lastTime = s.time;
      }
    }
    const entries = Array.from(map.values()).map((entry) => {
      let primaryPlace = PLACE_ORDER[0];
      let best = -1;
      for (const placeId of PLACE_ORDER) {
        const n = entry.placeBirds.get(placeId) || 0;
        if (n > best) {
          best = n;
          primaryPlace = placeId;
        }
      }
      return {
        ...entry,
        primaryPlace,
        habitatKey: PLACES[primaryPlace].habitatKey,
        habitat: PLACES[primaryPlace].habitat,
        isRare: RARE_SPECIES.has(entry.key),
      };
    });
    entries.sort((a, b) => {
      if (a.lastDate !== b.lastDate) return a.lastDate < b.lastDate ? 1 : -1;
      if (a.lastTime !== b.lastTime) return a.lastTime < b.lastTime ? 1 : -1;
      return a.species.localeCompare(b.species);
    });
    return entries;
  }

  function lifeFilterCount(entries, key) {
    if (key === "all") return entries.length;
    if (key === "rare") return entries.filter((entry) => entry.isRare).length;
    return entries.filter((entry) => entry.habitatKey === key).length;
  }

  function placeTotals() {
    return PLACE_ORDER.map((placeId) => {
      const rows = sightings.filter((s) => s.place === placeId);
      return {
        placeId,
        rows: rows.length,
        birds: rows.reduce((sum, s) => sum + s.count, 0),
      };
    });
  }

  /* ---------- Today ---------- */

  function renderToday() {
    const list = todaySightings();
    const birds = list.reduce((sum, s) => sum + s.count, 0);
    el.todayCount.textContent = `${list.length} ${plural(list.length, "sighting")} · ${birds} ${plural(birds, "bird")} logged today`;

    el.todayList.innerHTML = list
      .map((s) => {
        const place = PLACES[s.place];
        return `
        <li class="sighting" data-row data-id="${s.id}" data-species="${escapeHtml(s.species)}" data-place="${s.place}">
          ${stampIcon(s.place)}
          <div class="sighting__body">
            <h3 class="sighting__name">${escapeHtml(s.species)}</h3>
            <p class="sighting__meta">${place.name} · ${s.time}</p>
          </div>
          <span class="tag tag--count" aria-label="${s.count} birds">×${s.count}</span>
          <button class="btn btn--small btn--ghost sighting__more" type="button" data-action="more" data-id="${s.id}">Add one more</button>
        </li>`;
      })
      .join("");
  }

  /* ---------- Life list ---------- */

  function updateFilterLabels(entries) {
    for (const button of el.filters) {
      const key = button.dataset.habitat;
      button.textContent = `${FILTER_LABELS[key]} ${lifeFilterCount(entries, key)}`;
      button.setAttribute("aria-pressed", key === lifeFilter ? "true" : "false");
    }
  }

  function renderLifeList() {
    const entries = buildLifeList();
    const rowCount = entries.reduce((sum, entry) => sum + entry.rowCount, 0);
    const birds = entries.reduce((sum, entry) => sum + entry.birds, 0);
    el.lifeCount.textContent = `${entries.length} species · ${rowCount} ${plural(rowCount, "sighting")} · ${birds} ${plural(birds, "bird")} logged`;
    updateFilterLabels(entries);

    let visible;
    if (lifeFilter === "all") visible = entries;
    else if (lifeFilter === "rare") visible = entries.filter((entry) => entry.isRare);
    else visible = entries.filter((entry) => entry.habitatKey === lifeFilter);

    if (visible.length === 0) {
      el.lifeList.hidden = true;
      el.lifeList.innerHTML = "";
      el.lifeEmpty.hidden = false;
      if (lifeFilter === "rare") {
        el.lifeEmptyTitle.textContent = "No rare birds on your list yet.";
        el.lifeEmptyBody.textContent = "Rare visitors land here when you log one. Try the pond at first light.";
      } else {
        const label = (FILTER_LABELS[lifeFilter] || "matching").toLowerCase();
        el.lifeEmptyTitle.textContent = `No ${label} birds on your list yet.`;
        el.lifeEmptyBody.textContent = `Log a sighting at a ${label} place and it lands here.`;
      }
      el.lifeEmptyAction.textContent = "Show all species";
      el.lifeEmptyAction.hidden = false;
      return;
    }

    el.lifeEmpty.hidden = true;
    el.lifeList.hidden = false;
    let markedFresh = false;
    const fresh = new Set();
    for (const entry of visible) {
      if (!revealedSpecies.has(entry.key)) {
        fresh.add(entry.key);
        markedFresh = true;
      }
    }
    el.lifeList.innerHTML = visible
      .map((entry) => {
        const place = PLACES[entry.primaryPlace];
        return `
        <li class="life-row${fresh.has(entry.key) ? " is-new" : ""}" data-row data-species="${escapeHtml(entry.species)}" data-habitat="${entry.habitatKey}" data-rare="${entry.isRare ? "true" : "false"}">
          ${stampIcon(entry.primaryPlace)}
          <div class="life-row__body">
            <h2 class="life-row__name">${escapeHtml(entry.species)}</h2>
            <p class="life-row__meta">First seen ${formatDate(entry.firstDate)}</p>
            <p class="life-row__where">${place.name} · ${entry.rowCount} ${plural(entry.rowCount, "sighting")}</p>
          </div>
          <span class="tag tag--count" aria-label="${entry.birds} birds">×${entry.birds}</span>
        </li>`;
      })
      .join("");
    if (markedFresh) {
      for (const entry of visible) revealedSpecies.add(entry.key);
    }
  }

  function startLifeLoad() {
    if (lifeLoaded) {
      renderLifeList();
      return;
    }
    if (lifeLoading) return;
    lifeLoading = true;
    el.lifeLoading.hidden = false;
    el.lifeBody.setAttribute("aria-busy", "true");
    el.lifeList.hidden = true;
    el.lifeEmpty.hidden = true;
    lifeTimer = window.setTimeout(() => {
      lifeLoading = false;
      lifeLoaded = true;
      el.lifeLoading.hidden = true;
      el.lifeBody.removeAttribute("aria-busy");
      renderLifeList();
    }, 650);
  }

  /* ---------- Places ---------- */

  function renderPlaces() {
    const totals = placeTotals();
    const totalBirds = totals.reduce((sum, item) => sum + item.birds, 0);
    el.placesCount.textContent = `3 places · ${totalBirds} ${plural(totalBirds, "bird")} logged`;
    el.placesList.innerHTML = totals
      .map((item) => {
        const place = PLACES[item.placeId];
        return `
        <li class="place" data-row data-place="${item.placeId}">
          ${stampIcon(item.placeId)}
          <div class="place__body">
            <h2 class="place__name">${place.name}</h2>
            <p class="place__meta">${place.habitat} · ${item.rows} ${plural(item.rows, "sighting")}</p>
          </div>
          <span class="tag tag--count" aria-label="${item.birds} birds">×${item.birds}</span>
          <button class="btn btn--small btn--ghost place__more" type="button" data-log-place="${item.placeId}">Log from here</button>
        </li>`;
      })
      .join("");
  }

  /* ---------- Tabs ---------- */

  function showPanel(tab, options = {}) {
    const changed = activeTab !== tab;
    activeTab = tab;
    for (const key of Object.keys(el.panels)) {
      el.panels[key].hidden = key !== tab;
    }
    for (const button of el.tabs) {
      const on = button.dataset.tab === tab;
      button.classList.toggle("is-active", on);
      if (on) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    }
    if (tab === "today") renderToday();
    if (tab === "life") startLifeLoad();
    if (tab === "places") renderPlaces();
    if (options.focus !== false) {
      const heading = tab === "today" ? el.todayTitle : tab === "life" ? el.lifeTitle : el.placesTitle;
      heading.focus({ preventScroll: changed ? false : false });
    }
  }

  /* ---------- Log form ---------- */

  function syncCount() {
    el.countValue.textContent = String(formCount);
    el.countMinus.disabled = formCount <= 1;
    el.countPlus.disabled = formCount >= 99;
  }

  function clearSpeciesError() {
    el.speciesError.hidden = true;
    el.speciesError.textContent = "";
    el.species.removeAttribute("aria-invalid");
  }

  function openLogForm(presetPlace) {
    el.logForm.hidden = false;
    el.logOpen.setAttribute("aria-expanded", "true");
    clearSpeciesError();
    if (presetPlace && PLACES[presetPlace]) {
      el.place.value = presetPlace;
    }
    el.species.focus();
  }

  function closeLogForm(returnFocus = true) {
    el.logForm.hidden = true;
    el.logOpen.setAttribute("aria-expanded", "false");
    clearSpeciesError();
    if (returnFocus) el.logOpen.focus();
  }

  function resetLogForm() {
    el.species.value = "";
    formCount = 1;
    syncCount();
    el.place.value = "garden";
    clearSpeciesError();
  }

  function addSighting(speciesInput, count, placeId) {
    const existing = sightings.find(
      (s) => s.date === TODAY && s.place === placeId && s.species.toLowerCase() === speciesInput.toLowerCase()
    );
    if (existing) {
      existing.count += count;
      return {
        id: existing.id,
        toast: `Saved ${existing.species} ×${count} more at ${PLACES[placeId].name}.`,
      };
    }
    const id = `s${nextId++}`;
    const species = capitalize(speciesInput);
    sightings.push({
      id,
      species,
      count,
      place: placeId,
      date: TODAY,
      time: formatMinutes(demoMinutes),
    });
    demoMinutes += 7;
    return {
      id,
      toast: `Saved ${species} ×${count} at ${PLACES[placeId].name}.`,
    };
  }

  /* ---------- Events ---------- */

  for (const button of el.tabs) {
    button.addEventListener("click", () => showPanel(button.dataset.tab));
  }

  el.logOpen.addEventListener("click", () => {
    if (el.logForm.hidden) {
      resetLogForm();
      openLogForm();
    } else {
      closeLogForm();
    }
  });

  el.logCancel.addEventListener("click", () => {
    if (saving) return;
    closeLogForm();
  });

  el.countMinus.addEventListener("click", () => {
    if (formCount > 1) {
      formCount -= 1;
      syncCount();
    }
  });

  el.countPlus.addEventListener("click", () => {
    if (formCount < 99) {
      formCount += 1;
      syncCount();
    }
  });

  el.species.addEventListener("input", () => {
    if (el.species.value.trim()) clearSpeciesError();
  });

  el.logForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (saving) return;
    const species = el.species.value.trim().replace(/\s+/g, " ");
    if (!species) {
      el.speciesError.textContent = "Name the bird you saw, for example “Wren”.";
      el.speciesError.hidden = false;
      el.species.setAttribute("aria-invalid", "true");
      el.species.focus();
      return;
    }
    clearSpeciesError();
    saving = true;
    el.logForm.setAttribute("aria-busy", "true");
    el.logSave.disabled = true;
    el.logSave.textContent = "Saving…";
    el.logCancel.disabled = true;
    const count = formCount;
    const placeId = el.place.value;

    window.setTimeout(() => {
      const saved = addSighting(species, count, placeId);
      saving = false;
      el.logForm.removeAttribute("aria-busy");
      el.logSave.disabled = false;
      el.logSave.textContent = "Save sighting";
      el.logCancel.disabled = false;
      resetLogForm();
      closeLogForm(false);
      renderToday();
      if (lifeLoaded) renderLifeList();
      if (!el.panels.places.hidden) renderPlaces();
      showToast(saved.toast);
      const row = el.todayList.querySelector(`[data-id="${saved.id}"]`);
      if (row) {
        const tag = row.querySelector(".tag--count");
        if (tag) {
          tag.classList.remove("is-popped");
          void tag.offsetWidth;
          row.classList.add("is-popped");
          window.setTimeout(() => row.classList.remove("is-popped"), 300);
        }
        const more = row.querySelector('[data-action="more"]');
        if (more) more.focus();
      }
    }, 500);
  });

  el.todayList.addEventListener("click", (event) => {
    const button = event.target.closest('button[data-action="more"]');
    if (!button) return;
    const sighting = sightings.find((s) => s.id === button.dataset.id);
    if (!sighting) return;
    sighting.count += 1;
    const row = button.closest(".sighting");
    const tag = row.querySelector(".tag--count");
    tag.textContent = `×${sighting.count}`;
    tag.setAttribute("aria-label", `${sighting.count} birds`);
    row.classList.remove("is-popped");
    void row.offsetWidth;
    row.classList.add("is-popped");
    window.setTimeout(() => row.classList.remove("is-popped"), 300);
    const list = todaySightings();
    const birds = list.reduce((sum, s) => sum + s.count, 0);
    el.todayCount.textContent = `${list.length} ${plural(list.length, "sighting")} · ${birds} ${plural(birds, "bird")} logged today`;
    if (lifeLoaded) renderLifeList();
    if (!el.panels.places.hidden) renderPlaces();
    showToast(`${sighting.species} ×${sighting.count} at ${PLACES[sighting.place].name}.`);
  });

  for (const button of el.filters) {
    button.addEventListener("click", () => {
      lifeFilter = button.dataset.habitat;
      renderLifeList();
    });
  }

  el.lifeEmptyAction.addEventListener("click", () => {
    lifeFilter = "all";
    renderLifeList();
    const all = el.filters.find((button) => button.dataset.habitat === "all");
    if (all) all.focus();
  });

  el.placesList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-log-place]");
    if (!button) return;
    const placeId = button.dataset.logPlace;
    showPanel("today", { focus: false });
    resetLogForm();
    openLogForm(placeId);
    showToast(`Logging at ${PLACES[placeId].name}.`);
  });

  /* ---------- Boot ---------- */

  syncCount();
  renderToday();
  renderPlaces();
  updateFilterLabels(buildLifeList());
})();
