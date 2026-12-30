// Wren — page-specific interaction, state, copy and contrast evidence for verify.mjs.
// Runs in Chromium at 360x800 after the static measurements and the review screenshots.

async function contrastOnPage(page) {
  return page.evaluate(() => {
    const parse = (s) => {
      const m = s.match(/^rgba?\(([^)]+)\)$/);
      if (!m) return null;
      const p = m[1].split(/[,\s/]+/).filter(Boolean).map(Number);
      if (p.length < 3 || p.slice(0, 3).some(Number.isNaN)) return null;
      return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
    };
    const ch = (v) => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    };
    const lum = (c) => 0.2126 * ch(c.r) + 0.7152 * ch(c.g) + 0.0722 * ch(c.b);
    const over = (fg, bg) => ({
      r: fg.r * fg.a + bg.r * (1 - fg.a),
      g: fg.g * fg.a + bg.g * (1 - fg.a),
      b: fg.b * fg.a + bg.b * (1 - fg.a),
      a: 1,
    });
    const bgOf = (el) => {
      let node = el;
      const layers = [];
      while (node && node.nodeType === 1) {
        const cs = getComputedStyle(node);
        const c = parse(cs.backgroundColor);
        if (c && c.a > 0) {
          layers.push(c);
          if (c.a >= 0.999) break;
        }
        node = node.parentElement;
      }
      let bg = { r: 255, g: 255, b: 255, a: 1 };
      for (let i = layers.length - 1; i >= 0; i--) bg = over(layers[i], bg);
      return bg;
    };
    const visible = (el) => {
      if (!el) return false;
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    };
    const describe = (el) =>
      el.tagName.toLowerCase() +
      (el.id ? "#" + el.id : "") +
      (el.classList && el.classList.length ? "." + Array.from(el.classList).slice(0, 2).join(".") : "");
    const round2 = (n) => Math.round(n * 100) / 100;
    let checked = 0;
    const failures = [];
    let min = null;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "TITLE", "OPTION"].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const el = node.parentElement;
      if (!visible(el)) continue;
      const cs = getComputedStyle(el);
      const fg = parse(cs.color);
      if (!fg) continue;
      const bg = bgOf(el);
      const front = fg.a < 0.999 ? over(fg, bg) : fg;
      const la = lum(front);
      const lb = lum(bg);
      const ratio = (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
      const fontSize = parseFloat(cs.fontSize);
      const fontWeight = parseInt(cs.fontWeight, 10) || 400;
      const isLarge = fontSize >= 24 || (fontSize >= 18.66 && fontWeight >= 700);
      const required = isLarge ? 3 : 4.5;
      checked += 1;
      const info = {
        text: node.nodeValue.trim().replace(/\s+/g, " ").slice(0, 48),
        selector: describe(el),
        ratio: round2(ratio),
        required,
        fontSize: round2(fontSize),
      };
      if (!min || info.ratio < min.ratio) min = info;
      if (ratio + 0.005 < required) failures.push(info);
    }
    return { checked, failures: failures.slice(0, 8), failureCount: failures.length, minRatio: min ? min.ratio : null, minInfo: min };
  });
}

export async function checkInteractions(page) {
  const results = {};
  const wait = (ms) => page.waitForTimeout(ms);
  const shot = async (name) => {
    await page.screenshot({ path: `designs/001-bird-log/${name}`, animations: "disabled" });
  };
  const reload = async () => {
    await page.reload({ waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await wait(350);
    await page.evaluate(() => {
      window.scrollTo(0, 0);
      const main = document.getElementById("main");
      if (main) main.scrollTop = 0;
    });
  };

  const readToday = () =>
    page.evaluate(() => ({
      count: document.getElementById("today-count").textContent.trim(),
      rows: Array.from(document.querySelectorAll("#today-list [data-row]")).map((row) => ({
        id: row.dataset.id,
        species: row.dataset.species,
        place: row.dataset.place,
        tag: row.querySelector(".tag--count").textContent.trim(),
        tagLabel: row.querySelector(".tag--count").getAttribute("aria-label"),
        meta: row.querySelector(".sighting__meta").textContent.trim(),
      })),
      toast: document.getElementById("toast").textContent.trim(),
      formHidden: document.getElementById("log-form").hidden,
      expanded: document.getElementById("log-open").getAttribute("aria-expanded"),
      visiblePanel: Array.from(document.querySelectorAll("[data-panel]")).filter((p) => !p.hidden).map((p) => p.dataset.panel),
    }));

  const readLife = () =>
    page.evaluate(() => ({
      count: document.getElementById("life-count").textContent.trim(),
      loadingHidden: document.getElementById("life-loading").hidden,
      listHidden: document.getElementById("life-list").hidden,
      emptyHidden: document.getElementById("life-empty").hidden,
      emptyTitle: document.getElementById("life-empty-title").textContent.trim(),
      emptyBody: document.getElementById("life-empty-body").textContent.trim(),
      emptyAction: document.getElementById("life-empty-action").textContent.trim(),
      busy: document.getElementById("life-body").getAttribute("aria-busy"),
      rows: Array.from(document.querySelectorAll("#life-list [data-row]")).map((row) => ({
        species: row.dataset.species,
        habitat: row.dataset.habitat,
        meta: row.querySelector(".life-row__meta").textContent.trim(),
        where: row.querySelector(".life-row__where").textContent.trim(),
        tag: row.querySelector(".tag--count").textContent.trim(),
      })),
      filters: Object.fromEntries(
        Array.from(document.querySelectorAll("button[data-habitat]")).map((b) => [
          b.dataset.habitat,
          { label: b.textContent.trim(), pressed: b.getAttribute("aria-pressed") },
        ])
      ),
    }));

  /* ---------- 1. First-viewport working control: Add one more ---------- */

  await reload();
  const moreBtn = page.locator('#today-list [data-action="more"]').first();
  const moreBox = await moreBtn.boundingBox();
  const moreLabel = (await moreBtn.innerText()).trim();
  const todayBefore = await readToday();
  await moreBtn.click();
  await wait(320);
  const todayAfter = await readToday();
  const moreFocus = await page.evaluate(() => ({
    tag: document.activeElement ? document.activeElement.tagName : "",
    action: document.activeElement ? document.activeElement.dataset.action || "" : "",
    id: document.activeElement ? document.activeElement.dataset.id || "" : "",
  }));
  results.firstViewportControl = {
    pass:
      moreLabel === "Add one more" &&
      !!moreBox &&
      moreBox.y < 800 &&
      todayBefore.rows[0].tag === "×2" &&
      todayAfter.rows[0].tag === "×3" &&
      todayAfter.count === "3 sightings · 7 birds logged today" &&
      todayAfter.toast === "Wren ×3 at Garden feeders." &&
      moreFocus.action === "more" &&
      moreFocus.id === "s4",
    label: moreLabel,
    selector: '#today-list [data-action="more"] (Wren row)',
    boxY: moreBox ? Math.round(moreBox.y) : null,
    before: { count: todayBefore.count, firstRow: todayBefore.rows[0] },
    after: { count: todayAfter.count, firstRow: todayAfter.rows[0], toast: todayAfter.toast },
    focusKept: moreFocus,
  };

  /* ---------- 2. Add one more on another row ---------- */

  await page.locator('#today-list [data-action="more"]').nth(2).click();
  await wait(300);
  const incAfter = await readToday();
  results.increment = {
    pass:
      incAfter.rows[2].species === "Blue tit" &&
      incAfter.rows[2].tag === "×4" &&
      incAfter.rows[2].tagLabel === "4 birds" &&
      incAfter.count === "3 sightings · 8 birds logged today" &&
      incAfter.toast === "Blue tit ×4 at Garden feeders.",
    label: "Add one more (Blue tit row)",
    before: { tag: todayAfter.rows[2].tag, count: todayAfter.count },
    after: { tag: incAfter.rows[2].tag, count: incAfter.count, toast: incAfter.toast },
  };

  /* ---------- 3. Tabs and bottom navigation ---------- */

  await reload();
  const tabTodayBefore = await page.evaluate(() => ({
    visible: Array.from(document.querySelectorAll("[data-panel]")).filter((p) => !p.hidden).map((p) => p.dataset.panel),
    current: Array.from(document.querySelectorAll("[data-tab]")).map((b) => ({
      tab: b.dataset.tab,
      current: b.getAttribute("aria-current"),
    })),
  }));
  await page.locator('[data-tab="life"]').click();
  await wait(140);
  const lifeEarly = await page.evaluate(() => ({
    todayHidden: document.getElementById("panel-today").hidden,
    lifeHidden: document.getElementById("panel-life").hidden,
    loadingHidden: document.getElementById("life-loading").hidden,
    listHidden: document.getElementById("life-list").hidden,
    busy: document.getElementById("life-body").getAttribute("aria-busy"),
    skeletons: document.querySelectorAll("#life-loading .skeleton").length,
    focused: document.activeElement.id,
    lifeCurrent: document.querySelector('[data-tab="life"]').getAttribute("aria-current"),
    todayCurrent: document.querySelector('[data-tab="today"]').getAttribute("aria-current"),
  }));
  await shot("state-loading-360.png");
  await wait(700);
  const lifeReady = await readLife();
  await shot("state-life-list-360.png");
  await page.locator('[data-tab="places"]').click();
  await wait(300);
  const placesState = await page.evaluate(() => ({
    todayHidden: document.getElementById("panel-today").hidden,
    placesHidden: document.getElementById("panel-places").hidden,
    lifeHidden: document.getElementById("panel-life").hidden,
    rows: document.querySelectorAll("#places-list [data-row]").length,
    focused: document.activeElement.id,
    placesCurrent: document.querySelector('[data-tab="places"]').getAttribute("aria-current"),
  }));
  await shot("state-places-360.png");
  await page.locator('[data-tab="today"]').click();
  await wait(300);
  const todayBack = await page.evaluate(() => ({
    todayHidden: document.getElementById("panel-today").hidden,
    placesHidden: document.getElementById("panel-places").hidden,
    focused: document.activeElement.id,
    todayCurrent: document.querySelector('[data-tab="today"]').getAttribute("aria-current"),
  }));
  results.tabs = {
    pass:
      tabTodayBefore.visible.join("|") === "today" &&
      lifeEarly.todayHidden === true &&
      lifeEarly.lifeHidden === false &&
      lifeEarly.loadingHidden === false &&
      lifeEarly.listHidden === true &&
      lifeEarly.busy === "true" &&
      lifeEarly.skeletons === 3 &&
      lifeEarly.focused === "life-title" &&
      lifeEarly.lifeCurrent === "page" &&
      lifeEarly.todayCurrent === null &&
      lifeReady.loadingHidden === true &&
      lifeReady.listHidden === false &&
      lifeReady.rows.length === 6 &&
      placesState.todayHidden === true &&
      placesState.placesHidden === false &&
      placesState.lifeHidden === true &&
      placesState.rows === 3 &&
      placesState.focused === "places-title" &&
      placesState.placesCurrent === "page" &&
      todayBack.todayHidden === false &&
      todayBack.placesHidden === true &&
      todayBack.focused === "today-title" &&
      todayBack.todayCurrent === "page",
    labels: ["Today", "Life list", "Places"],
    before: tabTodayBefore,
    lifeLoading: lifeEarly,
    lifeReady: { rows: lifeReady.rows.length, loadingHidden: lifeReady.loadingHidden },
    places: placesState,
    todayBack,
  };

  /* ---------- 4. Life list content and loading ---------- */

  await reload();
  await page.locator('[data-tab="life"]').click();
  await wait(120);
  const lifeLoading = await page.evaluate(() => ({
    loadingHidden: document.getElementById("life-loading").hidden,
    loadingNote: document.querySelector("#life-loading .loading-note").textContent.trim(),
    skeletonCount: document.querySelectorAll("#life-loading .skeleton").length,
    busy: document.getElementById("life-body").getAttribute("aria-busy"),
    listHidden: document.getElementById("life-list").hidden,
    emptyHidden: document.getElementById("life-empty").hidden,
  }));
  await wait(720);
  const life = await readLife();
  results.lifeList = {
    pass:
      lifeLoading.loadingHidden === false &&
      lifeLoading.loadingNote === "Opening the field notebook…" &&
      lifeLoading.skeletonCount === 3 &&
      lifeLoading.busy === "true" &&
      lifeLoading.listHidden === true &&
      life.listHidden === false &&
      life.loadingHidden === true &&
      life.busy === null &&
      life.count === "6 species · 6 sightings · 12 birds logged" &&
      life.rows.length === 6 &&
      life.rows[0].species === "Wren" &&
      life.rows[0].meta === "First seen 29 Dec 2026" &&
      life.rows[0].where === "Garden feeders · 1 sighting" &&
      life.rows[0].tag === "×2" &&
      life.rows[3].species === "Goldfinch" &&
      life.rows[3].meta === "First seen 14 Dec 2026" &&
      life.rows[3].tag === "×4" &&
      life.filters.all.label === "All 6" &&
      life.filters.garden.label === "Garden 3" &&
      life.filters.water.label === "Water 2" &&
      life.filters.wood.label === "Wood 1" &&
      life.filters.rare.label === "Rare 0" &&
      life.filters.all.pressed === "true",
    loading: lifeLoading,
    count: life.count,
    rows: life.rows,
    filters: Object.fromEntries(Object.entries(life.filters).map(([k, v]) => [k, v.label])),
  };

  /* ---------- 5. Life list filters and the Rare empty state ---------- */

  await page.locator('button[data-habitat="garden"]').click();
  await wait(250);
  const garden = await readLife();
  await page.locator('button[data-habitat="water"]').click();
  await wait(250);
  const water = await readLife();
  await page.locator('button[data-habitat="wood"]').click();
  await wait(250);
  const wood = await readLife();
  await page.locator('button[data-habitat="rare"]').click();
  await wait(250);
  const rare = await readLife();
  await shot("state-life-empty-360.png");
  await page.locator("#life-empty-action").click();
  await wait(250);
  const allBack = await readLife();
  const allFocused = await page.evaluate(() => ({
    habitat: document.activeElement ? document.activeElement.dataset.habitat || "" : "",
  }));
  results.lifeFilters = {
    pass:
      garden.rows.length === 3 &&
      garden.rows.every((r) => r.habitat === "garden") &&
      garden.filters.garden.pressed === "true" &&
      garden.filters.all.pressed === "false" &&
      water.rows.length === 2 &&
      water.rows.every((r) => r.habitat === "water") &&
      wood.rows.length === 1 &&
      wood.rows[0].species === "Great tit" &&
      rare.rows.length === 0 &&
      rare.emptyHidden === false &&
      rare.listHidden === true &&
      rare.emptyTitle === "No rare birds on your list yet." &&
      rare.emptyBody === "Rare visitors land here when you log one. Try the pond at first light." &&
      rare.emptyAction === "Show all species" &&
      rare.filters.rare.pressed === "true" &&
      allBack.rows.length === 6 &&
      allBack.emptyHidden === true &&
      allBack.listHidden === false &&
      allBack.filters.all.pressed === "true" &&
      allFocused.habitat === "all",
    labels: ["Garden 3", "Water 2", "Wood 1", "Rare 0", "Show all species"],
    counts: { garden: garden.rows.length, water: water.rows.length, wood: wood.rows.length, rare: rare.rows.length, allBack: allBack.rows.length },
    empty: { title: rare.emptyTitle, body: rare.emptyBody, action: rare.emptyAction },
    afterReset: { rows: allBack.rows.length, focused: allFocused },
  };

  /* ---------- 6. Log form: open, error, stepper, saving, success ---------- */

  await reload();
  await page.locator("#log-open").click();
  await wait(200);
  const formOpen = await page.evaluate(() => ({
    hidden: document.getElementById("log-form").hidden,
    expanded: document.getElementById("log-open").getAttribute("aria-expanded"),
    focused: document.activeElement.id,
    count: document.getElementById("count-value").textContent.trim(),
    minusDisabled: document.getElementById("count-minus").disabled,
    plusDisabled: document.getElementById("count-plus").disabled,
    saveText: document.getElementById("log-save").textContent.trim(),
    place: document.getElementById("place").value,
  }));
  await page.locator("#log-save").click();
  await wait(160);
  const formError = await page.evaluate(() => ({
    errorHidden: document.getElementById("species-error").hidden,
    errorText: document.getElementById("species-error").textContent.trim(),
    invalid: document.getElementById("species").getAttribute("aria-invalid"),
    focused: document.activeElement.id,
    value: document.getElementById("species").value,
  }));
  await page.evaluate(() => {
    const save = document.getElementById("log-save");
    if (save) save.scrollIntoView({ block: "end" });
  });
  await wait(140);
  await shot("state-log-form-360.png");
  await page.locator("#species").fill("Pied wagtail");
  await wait(80);
  const errorCleared = await page.evaluate(() => ({
    errorHidden: document.getElementById("species-error").hidden,
    invalid: document.getElementById("species").getAttribute("aria-invalid"),
  }));
  await page.locator("#count-plus").click();
  await page.locator("#count-plus").click();
  await wait(80);
  const countThree = await page.evaluate(() => ({
    count: document.getElementById("count-value").textContent.trim(),
    minusDisabled: document.getElementById("count-minus").disabled,
  }));
  await page.locator("#count-minus").click();
  await wait(80);
  const countTwo = await page.evaluate(() => document.getElementById("count-value").textContent.trim());
  await page.locator("#count-plus").click();
  await page.selectOption("#place", "pond");
  await wait(80);
  await page.locator("#log-save").click();
  await wait(90);
  const formBusy = await page.evaluate(() => ({
    saveDisabled: document.getElementById("log-save").disabled,
    saveText: document.getElementById("log-save").textContent.trim(),
    formBusy: document.getElementById("log-form").getAttribute("aria-busy"),
    cancelDisabled: document.getElementById("log-cancel").disabled,
    formHidden: document.getElementById("log-form").hidden,
  }));
  await wait(620);
  const saved = await readToday();
  const savedFocus = await page.evaluate(() => ({
    action: document.activeElement ? document.activeElement.dataset.action || "" : "",
    id: document.activeElement ? document.activeElement.dataset.id || "" : "",
  }));
  await page.locator('[data-tab="life"]').click();
  await wait(820);
  const lifeAfterAdd = await readLife();
  results.logForm = {
    pass:
      formOpen.hidden === false &&
      formOpen.expanded === "true" &&
      formOpen.focused === "species" &&
      formOpen.count === "1" &&
      formOpen.minusDisabled === true &&
      formOpen.plusDisabled === false &&
      formOpen.place === "garden" &&
      formError.errorHidden === false &&
      formError.errorText === "Name the bird you saw, for example “Wren”." &&
      formError.invalid === "true" &&
      formError.focused === "species" &&
      errorCleared.errorHidden === true &&
      errorCleared.invalid === null &&
      countThree.count === "3" &&
      countThree.minusDisabled === false &&
      countTwo === "2" &&
      formBusy.saveDisabled === true &&
      formBusy.saveText === "Saving…" &&
      formBusy.formBusy === "true" &&
      formBusy.cancelDisabled === true &&
      formBusy.formHidden === false &&
      saved.formHidden === true &&
      saved.expanded === "false" &&
      saved.count === "4 sightings · 9 birds logged today" &&
      saved.rows.length === 4 &&
      saved.rows[0].species === "Pied wagtail" &&
      saved.rows[0].place === "pond" &&
      saved.rows[0].meta === "Mill pond · 10:05" &&
      saved.rows[0].tag === "×3" &&
      saved.toast === "Saved Pied wagtail ×3 at Mill pond." &&
      savedFocus.action === "more" &&
      savedFocus.id === saved.rows[0].id &&
      lifeAfterAdd.rows.length === 7 &&
      lifeAfterAdd.rows[0].species === "Pied wagtail" &&
      lifeAfterAdd.rows[0].meta === "First seen 29 Dec 2026" &&
      lifeAfterAdd.rows[0].tag === "×3" &&
      lifeAfterAdd.count === "7 species · 7 sightings · 15 birds logged",
    labels: { open: "Log a sighting", submit: "Save sighting", busy: "Saving…", cancel: "Cancel" },
    open: formOpen,
    error: formError,
    stepper: { afterPlusTwice: countThree, afterMinus: countTwo },
    busy: formBusy,
    saved: { count: saved.count, rows: saved.rows, toast: saved.toast, focus: savedFocus },
    lifeAfterAdd: { count: lifeAfterAdd.count, firstRow: lifeAfterAdd.rows[0], rows: lifeAfterAdd.rows.length },
  };

  /* ---------- 7. Log form: cancel and merge into an existing row ---------- */

  await reload();
  await page.locator("#log-open").click();
  await wait(160);
  await page.locator("#log-cancel").click();
  await wait(200);
  const cancelled = await page.evaluate(() => ({
    formHidden: document.getElementById("log-form").hidden,
    expanded: document.getElementById("log-open").getAttribute("aria-expanded"),
    focused: document.activeElement.id,
  }));
  await page.locator("#log-open").click();
  await wait(160);
  await page.locator("#species").fill("wren");
  await page.locator("#count-plus").click();
  await wait(80);
  const mergeCount = await page.evaluate(() => document.getElementById("count-value").textContent.trim());
  await page.locator("#log-save").click();
  await wait(720);
  const merged = await readToday();
  results.logMerge = {
    pass:
      cancelled.formHidden === true &&
      cancelled.expanded === "false" &&
      cancelled.focused === "log-open" &&
      mergeCount === "2" &&
      merged.rows.length === 3 &&
      merged.rows[0].species === "Wren" &&
      merged.rows[0].tag === "×4" &&
      merged.count === "3 sightings · 8 birds logged today" &&
      merged.toast === "Saved Wren ×2 more at Garden feeders.",
    cancelled,
    merged: { count: merged.count, firstRow: merged.rows[0], rows: merged.rows.length, toast: merged.toast },
  };

  /* ---------- 8. Places, totals and Log from here ---------- */

  await reload();
  await page.locator('[data-tab="places"]').click();
  await wait(300);
  const readPlaces = () =>
    page.evaluate(() => ({
      count: document.getElementById("places-count").textContent.trim(),
      rows: Array.from(document.querySelectorAll("#places-list [data-row]")).map((row) => ({
        place: row.dataset.place,
        name: row.querySelector(".place__name").textContent.trim(),
        meta: row.querySelector(".place__meta").textContent.trim(),
        tag: row.querySelector(".tag--count").textContent.trim(),
        action: row.querySelector("button").textContent.trim(),
      })),
    }));
  const placesBefore = await readPlaces();
  await page.locator('[data-log-place="pond"]').click();
  await wait(380);
  const fromHere = await page.evaluate(() => ({
    todayHidden: document.getElementById("panel-today").hidden,
    placesHidden: document.getElementById("panel-places").hidden,
    formHidden: document.getElementById("log-form").hidden,
    expanded: document.getElementById("log-open").getAttribute("aria-expanded"),
    place: document.getElementById("place").value,
    focused: document.activeElement.id,
    toast: document.getElementById("toast").textContent.trim(),
    todayCurrent: document.querySelector('[data-tab="today"]').getAttribute("aria-current"),
    placesCurrent: document.querySelector('[data-tab="places"]').getAttribute("aria-current"),
  }));
  await page.locator("#log-cancel").click();
  await wait(160);
  await page.locator('#today-list [data-action="more"]').first().click();
  await wait(320);
  await page.locator('[data-tab="places"]').click();
  await wait(300);
  const placesAfter = await readPlaces();
  results.places = {
    pass:
      placesBefore.count === "3 places · 12 birds logged" &&
      placesBefore.rows.length === 3 &&
      placesBefore.rows[0].name === "Garden feeders" &&
      placesBefore.rows[0].meta === "Garden · 3 sightings" &&
      placesBefore.rows[0].tag === "×9" &&
      placesBefore.rows[1].name === "Mill pond" &&
      placesBefore.rows[1].meta === "Water · 2 sightings" &&
      placesBefore.rows[1].tag === "×2" &&
      placesBefore.rows[2].name === "Oak copse" &&
      placesBefore.rows[2].meta === "Wood · 1 sighting" &&
      placesBefore.rows[2].tag === "×1" &&
      placesBefore.rows.every((r) => r.action === "Log from here") &&
      fromHere.todayHidden === false &&
      fromHere.placesHidden === true &&
      fromHere.formHidden === false &&
      fromHere.expanded === "true" &&
      fromHere.place === "pond" &&
      fromHere.focused === "species" &&
      fromHere.toast === "Logging at Mill pond." &&
      fromHere.todayCurrent === "page" &&
      fromHere.placesCurrent === null &&
      placesAfter.rows[0].tag === "×10" &&
      placesAfter.count === "3 places · 13 birds logged",
    labels: ["Log from here"],
    before: placesBefore,
    fromHere,
    afterIncrement: { gardenTag: placesAfter.rows[0].tag, count: placesAfter.count },
  };

  /* ---------- 9. Contrast of every visible text node on each tab ---------- */

  await reload();
  const contrastToday = await contrastOnPage(page);
  await page.locator('[data-tab="life"]').click();
  await wait(840);
  const contrastLifeAll = await contrastOnPage(page);
  await page.locator('button[data-habitat="rare"]').click();
  await wait(220);
  const contrastLifeEmpty = await contrastOnPage(page);
  await page.locator('[data-tab="places"]').click();
  await wait(300);
  const contrastPlaces = await contrastOnPage(page);
  results.contrastByTab = {
    pass:
      [contrastToday, contrastLifeAll, contrastLifeEmpty, contrastPlaces].every((c) => c.failureCount === 0 && c.minRatio >= 4.5),
    today: contrastToday,
    lifeList: contrastLifeAll,
    lifeEmpty: contrastLifeEmpty,
    places: contrastPlaces,
  };

  /* ---------- 10. Every visible control does something (reload before each) ---------- */

  const controlQuery = 'button, a[href], [role="button"]';
  const visibleInPage = (rootSelector = "body") =>
    page.evaluate(
      ({ selector, root }) => {
        const visible = (el) => {
          const cs = getComputedStyle(el);
          if (cs.display === "none" || cs.visibility === "hidden") return false;
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0;
        };
        return Array.from(document.querySelectorAll(`${root} ${selector}`))
          .filter(visible)
          .map((el, index) => ({
            index,
            label: (el.innerText || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ").slice(0, 50),
            tag: el.tagName.toLowerCase(),
            id: el.id || "",
            tab: el.dataset.tab || "",
            habitat: el.dataset.habitat || "",
            logPlace: el.dataset.logPlace || "",
            action: el.dataset.action || "",
            disabled: !!el.disabled,
          }));
      },
      { selector: controlQuery, root: rootSelector }
    );

  const snapshot = () =>
    page.evaluate(() => {
      const q = (s) => document.querySelector(s);
      return {
        text: document.body.innerText,
        hash: location.hash,
        toast: q("#toast").textContent,
        pressed: Array.from(document.querySelectorAll("[aria-pressed]"))
          .filter((el) => el.offsetParent !== null)
          .map((el) => el.getAttribute("aria-pressed"))
          .join(","),
        formHidden: q("#log-form").hidden,
        expanded: q("#log-open").getAttribute("aria-expanded"),
        countValue: q("#count-value").textContent,
        lifeLoadingHidden: q("#life-loading").hidden,
        lifeListHidden: q("#life-list").hidden,
        lifeEmptyHidden: q("#life-empty").hidden,
      };
    });

  const clickVisible = (index, rootSelector = "body") =>
    page.evaluate(
      ({ selector, root, idx }) => {
        const visible = (el) => {
          const cs = getComputedStyle(el);
          if (cs.display === "none" || cs.visibility === "hidden") return false;
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0;
        };
        const el = Array.from(document.querySelectorAll(`${root} ${selector}`)).filter(visible)[idx];
        if (el) el.click();
      },
      { selector: controlQuery, root: rootSelector, idx: index }
    );

  const sweep = [];

  // 10a. Controls visible on the loaded Today screen.
  await reload();
  const baseControls = await visibleInPage("body");
  for (const control of baseControls) {
    await reload();
    if (control.tab === "today") {
      // Today is already active; use it the way a person would: from another tab.
      await page.evaluate(() => document.querySelector('[data-tab="places"]').click());
      await wait(220);
    }
    const before = await snapshot();
    await clickVisible(control.index, "body");
    await wait(400);
    const after = await snapshot();
    sweep.push({
      label: control.label || control.id || "Skip to sightings",
      selector: control.tag + (control.id ? "#" + control.id : "") + (control.tab ? `[data-tab="${control.tab}"]` : "") + (control.action ? `[data-action="${control.action}"]` : ""),
      changed: JSON.stringify(before) !== JSON.stringify(after),
    });
  }

  // 10b. Controls inside the open log form.
  const openForm = async () => {
    await reload();
    await page.evaluate(() => document.getElementById("log-open").click());
    await wait(180);
  };
  const formControls = [
    { label: "Increase count", selector: "#count-plus", prepare: null },
    { label: "Decrease count", selector: "#count-minus", prepare: "plus" },
    { label: "Save sighting", selector: "#log-save", prepare: null },
    { label: "Cancel", selector: "#log-cancel", prepare: null },
  ];
  for (const control of formControls) {
    await openForm();
    if (control.prepare === "plus") {
      await page.evaluate(() => document.getElementById("count-plus").click());
      await wait(120);
    }
    const before = await snapshot();
    await page.evaluate((selector) => document.querySelector(selector).click(), control.selector);
    await wait(420);
    const after = await snapshot();
    sweep.push({
      label: control.label,
      selector: control.selector,
      changed: JSON.stringify(before) !== JSON.stringify(after),
    });
  }

  // 10c. Controls inside the Life list tab.
  const openLife = async () => {
    await reload();
    await page.evaluate(() => document.querySelector('[data-tab="life"]').click());
    await wait(840);
  };
  const lifeControls = [
    { label: "All 6", habitat: "all", prepare: "rare" },
    { label: "Garden 3", habitat: "garden", prepare: null },
    { label: "Water 2", habitat: "water", prepare: null },
    { label: "Wood 1", habitat: "wood", prepare: null },
    { label: "Rare 0", habitat: "rare", prepare: null },
  ];
  for (const control of lifeControls) {
    await openLife();
    if (control.prepare === "rare") {
      await page.evaluate(() => document.querySelector('button[data-habitat="rare"]').click());
      await wait(220);
    }
    const before = await snapshot();
    await page.evaluate((habitat) => document.querySelector(`button[data-habitat="${habitat}"]`).click(), control.habitat);
    await wait(260);
    const after = await snapshot();
    sweep.push({
      label: control.label,
      selector: `button[data-habitat="${control.habitat}"]`,
      changed: JSON.stringify(before) !== JSON.stringify(after),
    });
  }
  await openLife();
  await page.evaluate(() => document.querySelector('button[data-habitat="rare"]').click());
  await wait(220);
  {
    const before = await snapshot();
    await page.evaluate(() => document.getElementById("life-empty-action").click());
    await wait(260);
    const after = await snapshot();
    sweep.push({
      label: "Show all species",
      selector: "#life-empty-action",
      changed: JSON.stringify(before) !== JSON.stringify(after),
    });
  }

  // 10d. Controls inside the Places tab.
  const openPlaces = async () => {
    await reload();
    await page.evaluate(() => document.querySelector('[data-tab="places"]').click());
    await wait(280);
  };
  const placeControls = [
    { label: "Log from here (Garden feeders)", place: "garden" },
    { label: "Log from here (Mill pond)", place: "pond" },
    { label: "Log from here (Oak copse)", place: "copse" },
  ];
  for (const control of placeControls) {
    await openPlaces();
    const before = await snapshot();
    await page.evaluate((place) => document.querySelector(`[data-log-place="${place}"]`).click(), control.place);
    await wait(400);
    const after = await snapshot();
    sweep.push({
      label: control.label,
      selector: `[data-log-place="${control.place}"]`,
      changed: JSON.stringify(before) !== JSON.stringify(after),
    });
  }

  const dead = sweep.filter((entry) => !entry.changed);
  results.deadControls = {
    pass: sweep.length > 0 && dead.length === 0,
    count: sweep.length,
    dead: dead.map((entry) => entry.label),
    controls: sweep,
  };
  results.workingControls = {
    pass: results.deadControls.pass,
    count: sweep.length,
    groups: ["firstViewportControl", "increment", "tabs", "lifeFilters", "logForm", "logMerge", "places"],
  };

  /* ---------- 11. Copy pass: labels, headlines, no filler or placeholder names ---------- */

  await reload();
  const copyToday = await page.evaluate(() => {
    const visible = (el) => {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    };
    const labels = (root) =>
      Array.from(document.querySelectorAll(`${root} button, ${root} a[href]`))
        .filter(visible)
        .map((el) => (el.innerText || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " "));
    const tabLabels = Array.from(document.querySelectorAll(".tabbar button"))
      .filter(visible)
      .map((el) => (el.innerText || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " "));
    return {
      labels: [...labels("#panel-today"), ...tabLabels],
      tags: Array.from(document.querySelectorAll(".tag--sample")).map((t) => t.textContent.trim()),
      headlines: Array.from(document.querySelectorAll("#panel-today h1, #panel-today h2, #panel-today h3"))
        .filter(visible)
        .map((h) => h.textContent.trim().replace(/\s+/g, " ")),
    };
  });
  await page.locator('[data-tab="life"]').click();
  await wait(840);
  await page.locator('button[data-habitat="rare"]').click();
  await wait(250);
  const copyLife = await page.evaluate(() => {
    const visible = (el) => {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    };
    return {
      labels: Array.from(document.querySelectorAll("#panel-life button"))
        .filter(visible)
        .map((el) => (el.innerText || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ")),
      headlines: Array.from(document.querySelectorAll("#panel-life h1, #panel-life h2"))
        .filter(visible)
        .map((h) => h.textContent.trim().replace(/\s+/g, " ")),
      empty: Array.from(document.querySelectorAll("#life-empty h2, #life-empty p"))
        .filter(visible)
        .map((n) => n.textContent.trim().replace(/\s+/g, " ")),
    };
  });
  await page.locator('[data-tab="places"]').click();
  await wait(320);
  const copyPlaces = await page.evaluate(() => {
    const visible = (el) => {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    };
    return {
      labels: Array.from(document.querySelectorAll("#panel-places button"))
        .filter(visible)
        .map((el) => (el.innerText || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ")),
      headlines: Array.from(document.querySelectorAll("#panel-places h1, #panel-places h2"))
        .filter(visible)
        .map((h) => h.textContent.trim().replace(/\s+/g, " ")),
    };
  });
  const copyAll = await page.evaluate(() => {
    const text = document.body.textContent.replace(/\s+/g, " ");
    const vague = ["get started", "learn more", "submit", "continue", "click here", "read more", "see more", "find out more", "ok", "go", "button", "coming soon"];
    return {
      lorem: /lorem ipsum|dolor sit amet|consectetur adipiscing/i.test(text),
      placeholderNames: /\b(acme|john doe|jane doe|company name|item 1|item 01|sample text)\b/i.test(text),
      vague,
    };
  });
  const allLabels = [...copyToday.labels, ...copyLife.labels, ...copyPlaces.labels];
  const vagueHits = allLabels.filter((label) => copyAll.vague.includes(label.toLowerCase()));
  results.copyLabels = {
    pass:
      copyAll.lorem === false &&
      copyAll.placeholderNames === false &&
      vagueHits.length === 0 &&
      copyToday.labels.includes("Log a sighting") &&
      copyToday.labels.includes("Add one more") &&
      copyToday.labels.includes("Today") &&
      copyToday.labels.includes("Life list") &&
      copyToday.labels.includes("Places") &&
      copyLife.labels.includes("Show all species") &&
      copyPlaces.labels.filter((l) => l === "Log from here").length === 3 &&
      copyLife.empty.includes("No rare birds on your list yet.") &&
      copyToday.headlines.includes("Today's sightings") &&
      copyToday.headlines.includes("Logged today") &&
      copyLife.headlines.includes("Life list") &&
      copyPlaces.headlines.includes("Places") &&
      copyToday.tags.includes("Sample field notes"),
    labels: allLabels,
    vagueLabels: vagueHits,
    lorem: copyAll.lorem,
    placeholderNames: copyAll.placeholderNames,
    headlines: { today: copyToday.headlines, life: copyLife.headlines, places: copyPlaces.headlines },
    sampleTag: copyToday.tags,
  };

  /* ---------- 12. State summary ---------- */

  const statePass = {
    empty: results.lifeFilters.pass && results.lifeFilters.empty.title === "No rare birds on your list yet.",
    loading: results.lifeList.pass && results.tabs.lifeLoading.loadingHidden === false,
    error: results.logForm.pass && results.logForm.error.errorHidden === false,
    disabled:
      results.logForm.pass &&
      results.logForm.open.minusDisabled === true &&
      results.logForm.busy.saveDisabled === true &&
      results.logForm.busy.cancelDisabled === true,
    success: results.firstViewportControl.pass && results.logForm.pass && results.logMerge.pass,
  };
  results.states = {
    pass: Object.values(statePass).every(Boolean),
    reached: statePass,
    empty: {
      selector: "#life-empty (Rare filter)",
      title: results.lifeFilters.empty.title,
      body: results.lifeFilters.empty.body,
      action: results.lifeFilters.empty.action,
      note: "Today list empty n/a: it starts with 3 sample sightings and only grows. Places empty n/a: fixed list of 3 demo places.",
    },
    loading: {
      selector: "#life-loading .skeleton x3",
      during: results.lifeList.loading,
      after: results.lifeList.count,
      note: "Form busy state is covered under disabled and success.",
    },
    error: {
      selector: "#species-error",
      text: results.logForm.error.errorText,
      invalid: results.logForm.error.invalid,
      focused: results.logForm.error.focused,
    },
    disabled: {
      stepperMinusAtOne: results.logForm.open.minusDisabled,
      savingButton: results.logForm.busy,
      cancelWhileSaving: results.logForm.busy.cancelDisabled,
    },
    success: {
      addOneMore: results.firstViewportControl.after,
      savedSighting: results.logForm.saved,
      mergedSighting: results.logMerge.merged,
    },
  };

  return results;
}
