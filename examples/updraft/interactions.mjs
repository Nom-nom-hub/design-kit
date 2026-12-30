// Updraft — page-specific interaction and state evidence for verify.mjs.
// Runs in Chromium at 360x800 after the static measurements and screenshot.

export async function checkInteractions(page) {
  const results = {};
  const wait = (ms) => page.waitForTimeout(ms);
  const reload = async () => {
    await page.reload({ waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await wait(380);
    await page.evaluate(() => window.scrollTo(0, 0));
  };

  const snapshot = () =>
    page.evaluate(() => {
      const active = document.activeElement;
      const openDialog = document.querySelector("dialog[open]");
      return JSON.stringify({
        text: document.body.innerText,
        hash: location.hash,
        scrollY: Math.round(window.scrollY),
        active: active
          ? active.id ||
            active.getAttribute("data-cmd") ||
            active.getAttribute("data-action") ||
            active.getAttribute("data-view") ||
            active.getAttribute("data-menu-btn") ||
            active.tagName
          : "",
        windowHidden: document.getElementById("app-window").hidden,
        minimized: !document.getElementById("desk-minimized").hidden,
        closed: !document.getElementById("desk-closed").hidden,
        maximized: document.getElementById("app-window").classList.contains("is-maximized"),
        dialog: !!openDialog,
        openMenus: Array.from(document.querySelectorAll(".menu")).filter((m) => !m.hidden).length,
        values: Array.from(document.querySelectorAll("input, select"))
          .map((i) => `${i.id}:${i.value}`)
          .join("|"),
      });
    });

  const readBoard = () =>
    page.evaluate(() => {
      const vis = (el) => {
        if (!el) return false;
        const cs = getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden") return false;
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      };
      const active = document.activeElement;
      const winMax = document.getElementById("win-max");
      return {
        strips: Array.from(document.querySelectorAll("[data-strip]"))
          .filter(vis)
          .map((s) => ({
            id: s.dataset.id,
            bay: s.dataset.bay,
            cls: s.className,
            bg: getComputedStyle(s).backgroundColor,
            text: (s.innerText || "").trim().replace(/\s+/g, " ").slice(0, 90),
            action: (s.querySelector("[data-action]") || {}).innerText || "",
          })),
        counts: Object.fromEntries(
          Array.from(document.querySelectorAll("[data-bay-count]"))
            .filter(vis)
            .map((el) => [el.dataset.bayCount, el.textContent.trim()])
        ),
        visibleBays: Array.from(document.querySelectorAll(".bay[data-bay]"))
          .filter(vis)
          .map((b) => b.dataset.bay),
        emptyTitles: Object.fromEntries(
          Array.from(document.querySelectorAll(".bay[data-bay]"))
            .filter(vis)
            .map((b) => [b.dataset.bay, ((b.querySelector(".bay-empty__title") || {}).textContent || "").trim()])
        ),
        emptyCtas: Object.fromEntries(
          Array.from(document.querySelectorAll(".bay[data-bay]"))
            .filter(vis)
            .map((b) => [b.dataset.bay, ((b.querySelector(".bay-empty .btn") || {}).textContent || "").trim()])
        ),
        status: document.getElementById("status-msg").textContent.trim(),
        sub: document.getElementById("board-sub").textContent.trim(),
        stripCount: document.getElementById("strip-count").textContent.trim(),
        filedCount: document.getElementById("filed-count").textContent.trim(),
        boardEmptyHidden: document.getElementById("board-empty").hidden,
        baysHidden: document.getElementById("bays").hidden,
        boardEmptyHeading: document.getElementById("board-empty-heading").textContent.trim(),
        boardEmptyBody: document.getElementById("board-empty-body").textContent.trim(),
        boardEmptyCta: document.getElementById("clear-search-btn").textContent.trim(),
        search: document.getElementById("search").value,
        viewPressed: Object.fromEntries(
          Array.from(document.querySelectorAll(".view-btn")).map((b) => [b.dataset.view, b.getAttribute("aria-pressed")])
        ),
        viewChecked: Object.fromEntries(
          Array.from(document.querySelectorAll('#menu-view .menu__item')).map((b) => [b.dataset.view, b.getAttribute("aria-checked")])
        ),
        undoDisabled: document.getElementById("undo-menu-item").getAttribute("aria-disabled"),
        windowHidden: document.getElementById("app-window").hidden,
        minimizedHidden: document.getElementById("desk-minimized").hidden,
        minimizedText: document.getElementById("desk-minimized").innerText.trim().replace(/\s+/g, " "),
        closedHidden: document.getElementById("desk-closed").hidden,
        closedText: document.getElementById("desk-closed").innerText.trim().replace(/\s+/g, " "),
        maximized: document.getElementById("app-window").classList.contains("is-maximized"),
        winMaxLabel: winMax.getAttribute("aria-label"),
        winMaxPressed: winMax.getAttribute("aria-pressed"),
        ariaBusy: document.getElementById("board").getAttribute("aria-busy"),
        skeletonCount: Array.from(document.querySelectorAll(".skel-strip")).filter(vis).length,
        sync: {
          disabled: document.getElementById("sync-btn").disabled,
          label: document.getElementById("sync-label").textContent.trim(),
          spinnerVisible: vis(document.querySelector("#sync-btn .spinner")),
        },
        submit: {
          disabled: document.getElementById("launch-submit").disabled,
          label: document.getElementById("launch-submit").textContent.trim(),
        },
        form: {
          pilot: document.getElementById("pilot").value,
          reg: document.getElementById("reg").value,
          glider: document.getElementById("glider").value,
          launch: document.getElementById("launch-type").value,
          time: document.getElementById("launch-time").value,
        },
        dialogOpen: !!document.querySelector("dialog[open]"),
        dialogTitle: ((document.querySelector("dialog[open] .about__title") || {}).textContent || "").trim(),
        activeId: active ? active.id : "",
        activeTag: active ? active.tagName.toLowerCase() : "",
        activeText: active ? (active.innerText || active.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ") : "",
        activeBayHeading: active ? active.getAttribute("data-bay-heading") || "" : "",
      };
    });

  const openMenu = async (name) => {
    await page.click(`[data-menu-btn="${name}"]`);
    await wait(140);
  };
  const clickMenuItem = async (name, selector) => {
    await openMenu(name);
    await page.click(selector);
    await wait(380);
  };

  /* ---- 1. Window controls: minimize, maximize, close ---- */
  await reload();
  const windowStart = await readBoard();
  await page.click("#win-min");
  await wait(220);
  const minimized = await readBoard();
  await page.click("#restore-min-btn");
  await wait(220);
  const restored = await readBoard();
  await page.click("#win-max");
  await wait(260);
  const maximized = await readBoard();
  await page.click("#win-max");
  await wait(260);
  const unmaximized = await readBoard();
  await page.click("#win-close");
  await wait(220);
  const closed = await readBoard();
  await page.click("#reopen-btn");
  await wait(220);
  const reopened = await readBoard();
  results.windowControls = {
    pass:
      windowStart.windowHidden === false &&
      minimized.windowHidden === true &&
      minimized.minimizedHidden === false &&
      minimized.minimizedText.toLowerCase().includes("updraft — launch queue (minimized)") &&
      minimized.activeId === "restore-min-btn" &&
      restored.windowHidden === false &&
      restored.activeId === "win-min" &&
      maximized.maximized === true &&
      maximized.winMaxPressed === "true" &&
      maximized.winMaxLabel === "Restore window size" &&
      maximized.status === "Window maximized to the desk." &&
      unmaximized.maximized === false &&
      unmaximized.winMaxPressed === "false" &&
      unmaximized.winMaxLabel === "Maximize window" &&
      closed.windowHidden === true &&
      closed.closedHidden === false &&
      closed.closedText.toLowerCase().includes("window closed.") &&
      closed.activeId === "reopen-btn" &&
      reopened.windowHidden === false &&
      reopened.closedHidden === true &&
      reopened.activeId === "win-close",
    labels: ["Minimize window", "Maximize window", "Close window"],
    minimized: { hidden: minimized.windowHidden, mini: minimized.minimizedText, focus: minimized.activeId },
    maximize: {
      classOn: maximized.maximized,
      pressed: maximized.winMaxPressed,
      label: maximized.winMaxLabel,
      status: maximized.status,
      restoredClass: unmaximized.maximized,
      restoredLabel: unmaximized.winMaxLabel,
    },
    closed: { hidden: closed.windowHidden, panel: closed.closedText, focus: closed.activeId },
    reopened: { hidden: reopened.windowHidden, focus: reopened.activeId },
  };

  /* ---- 2. Menus, dialog, view filter, keyboard Escape ---- */
  await reload();
  await openMenu("file");
  const fileOpen = await page.evaluate(() => ({
    open: !document.getElementById("menu-file").hidden,
    expanded: document.querySelector('[data-menu-btn="file"]').getAttribute("aria-expanded"),
  }));
  await page.keyboard.press("Escape");
  await wait(160);
  const fileEscaped = await readBoard();
  const openMenusAfterEsc = await page.evaluate(() => Array.from(document.querySelectorAll(".menu")).filter((m) => !m.hidden).length);

  await clickMenuItem("file", '#menu-file [data-cmd="log-flight"]');
  const afterLogFlight = await readBoard();

  await reload();
  await clickMenuItem("view", '#menu-view [data-view="waiting"]');
  const afterViewWaiting = await readBoard();
  await clickMenuItem("view", '#menu-view [data-view="all"]');
  const afterViewAll = await readBoard();

  await reload();
  await clickMenuItem("help", '#menu-help [data-cmd="about"]');
  const aboutOpen = await readBoard();
  await page.click("#about-close");
  await wait(300);
  const aboutClosed = await readBoard();
  await clickMenuItem("help", '#menu-help [data-cmd="about"]');
  const aboutReopened = await readBoard();
  await page.keyboard.press("Escape");
  await wait(300);
  const aboutEscaped = await readBoard();

  await reload();
  await openMenu("file");
  await page.click('#menu-file [data-cmd="close-window"]');
  await wait(260);
  const closedByMenu = await readBoard();

  results.menus = {
    pass:
      fileOpen.open === true &&
      fileOpen.expanded === "true" &&
      fileEscaped.activeId === "" &&
      fileEscaped.activeTag === "button" &&
      openMenusAfterEsc === 0 &&
      afterLogFlight.activeId === "pilot" &&
      afterLogFlight.status.startsWith("Log a flight:") &&
      afterViewWaiting.visibleBays.join("|") === "waiting" &&
      afterViewWaiting.viewPressed.waiting === "true" &&
      afterViewWaiting.viewChecked.waiting === "true" &&
      afterViewWaiting.status === "Showing Waiting bay only." &&
      afterViewAll.visibleBays.length === 4 &&
      afterViewAll.viewPressed.all === "true" &&
      afterViewAll.status === "Showing all bays." &&
      aboutOpen.dialogOpen === true &&
      aboutOpen.dialogTitle === "About Updraft" &&
      aboutOpen.activeId === "about-close" &&
      aboutClosed.dialogOpen === false &&
      aboutClosed.activeTag === "button" &&
      aboutClosed.activeText === "Help" &&
      aboutReopened.dialogOpen === true &&
      aboutEscaped.dialogOpen === false &&
      closedByMenu.windowHidden === true &&
      closedByMenu.closedHidden === false,
    fileMenu: { open: fileOpen, escaped: { menusOpen: openMenusAfterEsc, focus: fileEscaped.activeText } },
    viewFilter: {
      waiting: { bays: afterViewWaiting.visibleBays, pressed: afterViewWaiting.viewPressed.waiting, status: afterViewWaiting.status },
      all: { bays: afterViewAll.visibleBays.length, pressed: afterViewAll.viewPressed.all, status: afterViewAll.status },
    },
    about: {
      open: { dialog: aboutOpen.dialogOpen, title: aboutOpen.dialogTitle, focus: aboutOpen.activeId },
      closed: { dialog: aboutClosed.dialogOpen, focus: aboutClosed.activeText },
      escaped: { dialog: aboutEscaped.dialogOpen },
    },
    closeFromMenu: { windowHidden: closedByMenu.windowHidden, panel: closedByMenu.closedText },
  };

  /* ---- 3. Strip flow: first-viewport control, four bays, file, undo ---- */
  await reload();
  const beforeMove = await readBoard();
  const firstBtn = page.locator('[data-strip][data-id="ST-014"] [data-action]').first();
  const firstBox = await firstBtn.boundingBox();
  const firstLabel = (await firstBtn.innerText()).trim();
  await firstBtn.click();
  await wait(360);
  const afterGrid = await readBoard();
  const stripGrid = afterGrid.strips.find((s) => s.id === "ST-014");
  await page.click('[data-strip][data-id="ST-014"] [data-action]');
  await wait(360);
  const afterAirborne = await readBoard();
  const stripAir = afterAirborne.strips.find((s) => s.id === "ST-014");
  await page.click('[data-strip][data-id="ST-014"] [data-action]');
  await wait(360);
  const afterLanded = await readBoard();
  const stripLand = afterLanded.strips.find((s) => s.id === "ST-014");
  await page.click('[data-strip][data-id="ST-014"] [data-action]');
  await wait(380);
  const afterFiled = await readBoard();
  await clickMenuItem("edit", '#menu-edit [data-cmd="undo"]');
  const afterUndo = await readBoard();
  const undoStrip = afterUndo.strips.find((s) => s.id === "ST-014");

  results.firstViewportControl = {
    pass:
      firstLabel === "Move to grid" &&
      !!firstBox &&
      firstBox.y < 800 &&
      beforeMove.strips.find((s) => s.id === "ST-014").bay === "waiting" &&
      stripGrid &&
      stripGrid.bay === "grid" &&
      afterGrid.status === "G-CKZ moved to Grid.",
    label: firstLabel,
    selector: '[data-strip][data-id="ST-014"] [data-action]',
    inFirstViewport: !!firstBox && firstBox.y < 800,
    boxY: firstBox ? Math.round(firstBox.y) : null,
    boxH: firstBox ? Math.round(firstBox.height) : null,
    before: { bay: beforeMove.strips.find((s) => s.id === "ST-014").bay, status: beforeMove.status },
    after: stripGrid ? { bay: stripGrid.bay, status: afterGrid.status } : null,
  };

  results.stripFlow = {
    pass:
      !!stripGrid &&
      stripGrid.bay === "grid" &&
      stripGrid.cls.includes("strip--grid") &&
      stripGrid.action === "Launch" &&
      afterGrid.status === "G-CKZ moved to Grid." &&
      afterGrid.counts.waiting === "1" &&
      afterGrid.counts.grid === "2" &&
      afterGrid.activeText === "Launch" &&
      !!stripAir &&
      stripAir.bay === "airborne" &&
      stripAir.cls.includes("strip--airborne") &&
      stripAir.action === "Land" &&
      afterAirborne.status === "G-CKZ moved to Airborne." &&
      afterAirborne.counts.grid === "1" &&
      afterAirborne.counts.airborne === "1" &&
      afterAirborne.activeText === "Land" &&
      afterAirborne.emptyTitles.airborne !== "No gliders airborne." &&
      !!stripLand &&
      stripLand.bay === "landed" &&
      stripLand.cls.includes("strip--landed") &&
      stripLand.action === "File strip" &&
      afterLanded.status === "G-CKZ moved to Landed." &&
      afterLanded.counts.airborne === "0" &&
      afterLanded.emptyTitles.airborne === "No gliders airborne." &&
      afterLanded.activeText === "File strip" &&
      !afterFiled.strips.some((s) => s.id === "ST-014") &&
      afterFiled.filedCount === "1" &&
      afterFiled.status === "G-CKZ filed. 4 strips on the board." &&
      afterFiled.activeBayHeading === "landed" &&
      undoStrip &&
      undoStrip.bay === "landed" &&
      afterUndo.filedCount === "0" &&
      afterUndo.status === "Undid the last move: G-CKZ is back in Landed." &&
      afterUndo.activeText === "File strip",
    grid: { bay: stripGrid && stripGrid.bay, action: stripGrid && stripGrid.action, bg: stripGrid && stripGrid.bg, status: afterGrid.status, counts: afterGrid.counts, focus: afterGrid.activeText },
    airborne: { bay: stripAir && stripAir.bay, action: stripAir && stripAir.action, bg: stripAir && stripAir.bg, status: afterAirborne.status, counts: afterAirborne.counts, focus: afterAirborne.activeText },
    landed: { bay: stripLand && stripLand.bay, action: stripLand && stripLand.action, bg: stripLand && stripLand.bg, status: afterLanded.status, counts: afterLanded.counts, focus: afterLanded.activeText },
    filed: { onBoard: afterFiled.strips.length, filedCount: afterFiled.filedCount, status: afterFiled.status, focus: afterFiled.activeBayHeading || afterFiled.activeText },
    undo: { bay: undoStrip && undoStrip.bay, filedCount: afterUndo.filedCount, status: afterUndo.status, focus: afterUndo.activeText },
  };

  /* ---- 4. Form: errors, busy, success, duplicate ---- */
  await reload();
  await page.fill("#launch-time", "");
  await page.click("#launch-submit");
  await wait(260);
  const formErrors = await page.evaluate(() => {
    const err = (id) => {
      const el = document.getElementById(id);
      return { hidden: el.hidden, text: el.textContent.trim() };
    };
    return {
      summary: err("launch-error"),
      pilot: err("pilot-error"),
      reg: err("reg-error"),
      glider: err("glider-error"),
      time: err("launch-time-error"),
      invalid: {
        pilot: document.getElementById("pilot").getAttribute("aria-invalid"),
        reg: document.getElementById("reg").getAttribute("aria-invalid"),
        glider: document.getElementById("glider").getAttribute("aria-invalid"),
        time: document.getElementById("launch-time").getAttribute("aria-invalid"),
      },
      focus: document.activeElement ? document.activeElement.id : "",
      status: document.getElementById("status-msg").textContent.trim(),
    };
  });

  await page.fill("#pilot", "Nell Grant");
  await page.fill("#reg", "g-new");
  await page.fill("#glider", "ASK 21");
  await page.fill("#launch-time", "10:45");
  await page.click("#launch-submit");
  await wait(140);
  const formSaving = await readBoard();
  await wait(430);
  const formSaved = await readBoard();
  const savedStrip = formSaved.strips.find((s) => s.id === "ST-016");

  await page.fill("#pilot", "Nell Grant");
  await page.fill("#reg", "G-NEW");
  await page.fill("#glider", "ASK 21");
  await page.click("#launch-submit");
  await wait(280);
  const formDuplicate = await page.evaluate(() => ({
    summaryHidden: document.getElementById("launch-error").hidden,
    summaryText: document.getElementById("launch-error").textContent.trim(),
    regHidden: document.getElementById("reg-error").hidden,
    regText: document.getElementById("reg-error").textContent.trim(),
    regInvalid: document.getElementById("reg").getAttribute("aria-invalid"),
    focus: document.activeElement ? document.activeElement.id : "",
  }));

  results.formAdd = {
    pass:
      formErrors.summary.hidden === false &&
      formErrors.summary.text === "4 fields need a fix before this launch can be added." &&
      formErrors.pilot.text === "Enter the pilot's name." &&
      formErrors.reg.text === "Enter the glider registration, for example G-CKZ." &&
      formErrors.glider.text === "Enter the glider type, for example ASK 21." &&
      formErrors.time.text === "Enter a launch time, for example 10:45." &&
      formErrors.invalid.pilot === "true" &&
      formErrors.invalid.reg === "true" &&
      formErrors.invalid.time === "true" &&
      formErrors.focus === "pilot" &&
      formErrors.status === "Launch not added: 4 fields need a fix." &&
      formSaving.submit.disabled === true &&
      formSaving.submit.label === "Adding…" &&
      formSaving.status === "Adding launch to Waiting…" &&
      !!savedStrip &&
      savedStrip.bay === "waiting" &&
      savedStrip.text.includes("G-NEW") &&
      savedStrip.text.includes("ASK 21") &&
      savedStrip.text.includes("Nell Grant") &&
      savedStrip.text.toLowerCase().includes("winch") &&
      formSaved.status === "Added G-NEW · ASK 21 to Waiting." &&
      formSaved.stripCount === "6 strips" &&
      formSaved.form.pilot === "" &&
      formSaved.form.reg === "" &&
      formSaved.form.glider === "" &&
      formSaved.form.launch === "Winch" &&
      formSaved.form.time === "10:45" &&
      formSaved.activeId === "pilot" &&
      formDuplicate.summaryHidden === false &&
      formDuplicate.summaryText === "One field needs a fix before this launch can be added." &&
      formDuplicate.regHidden === false &&
      formDuplicate.regText === "G-NEW is already on the board. File its strip or use another registration." &&
      formDuplicate.regInvalid === "true" &&
      formDuplicate.focus === "reg",
    errors: formErrors,
    saving: { disabled: formSaving.submit.disabled, label: formSaving.submit.label, status: formSaving.status },
    saved: { strip: savedStrip && savedStrip.text, id: savedStrip ? savedStrip.id : null, status: formSaved.status, counts: formSaved.counts, stripCount: formSaved.stripCount, focus: formSaved.activeId, form: formSaved.form },
    duplicate: formDuplicate,
  };

  /* ---- 5. Sync: loading, disabled, skeletons, success ---- */
  await reload();
  await page.click("#sync-btn");
  await wait(160);
  const syncing = await readBoard();
  await wait(840);
  const synced = await readBoard();
  results.sync = {
    pass:
      syncing.sync.disabled === true &&
      syncing.sync.label === "Syncing…" &&
      syncing.sync.spinnerVisible === true &&
      syncing.ariaBusy === "true" &&
      syncing.skeletonCount === 12 &&
      syncing.strips.length === 0 &&
      syncing.status === "Syncing tower log…" &&
      synced.sync.disabled === false &&
      synced.sync.label === "Sync tower log" &&
      synced.sync.spinnerVisible === false &&
      synced.ariaBusy === "false" &&
      synced.skeletonCount === 0 &&
      synced.strips.length === 5 &&
      synced.status === "Tower log synced — no new flights. 5 strips on the board." &&
      synced.activeId === "sync-btn",
    syncing: { button: syncing.sync, ariaBusy: syncing.ariaBusy, skeletons: syncing.skeletonCount, stripsShown: syncing.strips.length, status: syncing.status },
    synced: { button: synced.sync, ariaBusy: synced.ariaBusy, skeletons: synced.skeletonCount, stripsShown: synced.strips.length, status: synced.status, focus: synced.activeId },
  };

  /* ---- 6. Filters and search, including empty states ---- */
  await reload();
  await page.click('.view-btn[data-view="waiting"]');
  await wait(220);
  const viewWaiting = await readBoard();
  await page.fill("#search", "mia");
  await wait(240);
  const searchMia = await readBoard();
  await page.fill("#search", "zzz");
  await wait(240);
  const searchNone = await readBoard();
  await page.click("#clear-search-btn");
  await wait(240);
  const cleared = await readBoard();
  await page.click('.view-btn[data-view="all"]');
  await wait(220);
  await page.fill("#search", "priya");
  await wait(240);
  const searchPriya = await readBoard();
  await page.fill("#search", "");
  await wait(240);
  const searchClearedByTyping = await readBoard();

  results.filtersSearch = {
    pass:
      viewWaiting.visibleBays.join("|") === "waiting" &&
      viewWaiting.viewPressed.waiting === "true" &&
      viewWaiting.status === "Showing Waiting bay only." &&
      searchMia.strips.length === 1 &&
      searchMia.strips[0].id === "ST-014" &&
      searchMia.counts.waiting === "1" &&
      searchMia.status === "1 strip matches “mia”." &&
      searchNone.boardEmptyHidden === false &&
      searchNone.baysHidden === true &&
      searchNone.boardEmptyHeading === "No flights match “zzz”." &&
      searchNone.status === "No flights match “zzz”." &&
      cleared.search === "" &&
      cleared.boardEmptyHidden === true &&
      cleared.baysHidden === false &&
      cleared.strips.length === 2 &&
      cleared.visibleBays.join("|") === "waiting" &&
      cleared.status === "Search cleared." &&
      searchPriya.strips.length === 1 &&
      searchPriya.strips[0].id === "ST-013" &&
      searchPriya.emptyTitles.waiting === "No match in Waiting." &&
      searchPriya.boardEmptyHidden === true &&
      searchPriya.counts.waiting === "0" &&
      searchPriya.counts.grid === "1" &&
      searchClearedByTyping.search === "" &&
      searchClearedByTyping.strips.length === 5 &&
      searchClearedByTyping.emptyTitles.airborne === "No gliders airborne.",
    viewWaiting: { bays: viewWaiting.visibleBays, pressed: viewWaiting.viewPressed, status: viewWaiting.status },
    searchMia: { strips: searchMia.strips.map((s) => s.id), counts: searchMia.counts, status: searchMia.status },
    searchNone: { boardEmptyHidden: searchNone.boardEmptyHidden, heading: searchNone.boardEmptyHeading, body: searchNone.boardEmptyBody, cta: searchNone.boardEmptyCta, status: searchNone.status },
    cleared: { search: cleared.search, strips: cleared.strips.length, bays: cleared.visibleBays, status: cleared.status },
    searchPriya: { strips: searchPriya.strips.map((s) => s.id), emptyTitles: searchPriya.emptyTitles, counts: searchPriya.counts },
    typedClear: { strips: searchClearedByTyping.strips.length, airborneEmpty: searchClearedByTyping.emptyTitles.airborne },
  };

  /* ---- 7. Empty states: Airborne on load, Landed after filing, search ---- */
  await reload();
  const initial = await readBoard();
  const airArtBox = await page.evaluate(() => {
    const svg = document.querySelector('[data-bay="airborne"] .bay-empty__art');
    if (!svg) return null;
    const r = svg.getBoundingClientRect();
    return { w: Math.round(r.width), h: Math.round(r.height), label: svg.getAttribute("aria-labelledby") || "" };
  });
  await page.click('[data-bay="airborne"] [data-empty-cmd="view"]');
  await wait(240);
  const airCta = await readBoard();
  await page.click('.view-btn[data-view="all"]');
  await wait(200);
  await page.click('[data-strip][data-id="ST-011"] [data-action]');
  await wait(320);
  await page.click('[data-strip][data-id="ST-012"] [data-action]');
  await wait(320);
  const landedEmpty = await readBoard();
  await page.click('[data-bay="landed"] [data-empty-cmd="view"]');
  await wait(240);
  const landedCta = await readBoard();

  results.emptyStates = {
    pass:
      initial.emptyTitles.airborne === "No gliders airborne." &&
      initial.emptyCtas.airborne === "Show Waiting bay" &&
      !!airArtBox &&
      airArtBox.w >= 96 &&
      airArtBox.h >= 96 - 40 &&
      initial.emptyTitles.grid === "" &&
      airCta.visibleBays.join("|") === "waiting" &&
      airCta.status === "Showing Waiting bay only." &&
      landedEmpty.emptyTitles.landed === "No flights landed yet." &&
      landedEmpty.emptyCtas.landed === "Show Airborne bay" &&
      landedEmpty.filedCount === "2" &&
      landedEmpty.counts.landed === "0" &&
      landedCta.visibleBays.join("|") === "airborne" &&
      landedCta.emptyTitles.airborne === "No gliders airborne.",
    airborneOnLoad: { title: initial.emptyTitles.airborne, cta: initial.emptyCtas.airborne, art: airArtBox },
    airborneCta: { bays: airCta.visibleBays, status: airCta.status },
    landedAfterFiling: { title: landedEmpty.emptyTitles.landed, cta: landedEmpty.emptyCtas.landed, filed: landedEmpty.filedCount, count: landedEmpty.counts.landed },
    landedCta: { bays: landedCta.visibleBays, status: landedCta.status },
  };

  /* ---- 8. Undo disabled before any move, enabled after ---- */
  await reload();
  await openMenu("edit");
  const undoBefore = await page.evaluate(() => ({
    disabled: document.getElementById("undo-menu-item").getAttribute("aria-disabled"),
  }));
  await page.locator('#menu-edit [data-cmd="undo"]').click({ force: true });
  await wait(220);
  const afterDisabledUndo = await readBoard();
  await page.click('[data-strip][data-id="ST-015"] [data-action]');
  await wait(320);
  await openMenu("edit");
  const undoAfter = await page.evaluate(() => ({
    disabled: document.getElementById("undo-menu-item").getAttribute("aria-disabled"),
  }));
  await page.keyboard.press("Escape");

  results.undoDisabled = {
    pass:
      undoBefore.disabled === "true" &&
      afterDisabledUndo.filedCount === "0" &&
      afterDisabledUndo.strips.length === 5 &&
      afterDisabledUndo.status === "Ready. Board shows 5 strips." &&
      undoAfter.disabled === "false",
    before: undoBefore,
    afterMove: undoAfter,
  };

  /* ---- 9. Every control used once: toolbar, window, strips, bays ---- */
  await reload();
  const controlList = await page.evaluate(() => {
    const vis = (el) => {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    };
    return Array.from(document.querySelectorAll('button, a[href], [role="button"]'))
      .filter(vis)
      .filter((el) => !el.disabled && el.getAttribute("aria-disabled") !== "true")
      .map((el) => ({
        label: (el.innerText || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " "),
        selector: el.id ? `#${el.id}` : el.className.split(" ")[0],
      }));
  });

  const sweep = [];
  const dead = [];
  for (let index = 0; index < controlList.length; index += 1) {
    await reload();
    const before = await snapshot();
    const clicked = await page.evaluate((i) => {
      const vis = (el) => {
        const cs = getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden") return false;
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      };
      const els = Array.from(document.querySelectorAll('button, a[href], [role="button"]'))
        .filter(vis)
        .filter((el) => !el.disabled && el.getAttribute("aria-disabled") !== "true");
      const el = els[i];
      if (!el) return null;
      const label = (el.innerText || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ");
      el.click();
      return label;
    }, index);
    await wait(420);
    const after = await snapshot();
    const changed = clicked !== null && before !== after;
    sweep.push({ index, label: clicked || controlList[index].label, changed });
    if (!changed) dead.push(controlList[index]);
  }

  /* ---- 10. Every menu item used once ---- */
  const menuPlan = await page.evaluate(() => {
    const plan = [];
    document.querySelectorAll(".menubar__group").forEach((group) => {
      const btn = group.querySelector("[data-menu-btn]");
      const menu = group.querySelector(".menu");
      if (!btn || !menu) return;
      Array.from(menu.querySelectorAll(".menu__item")).forEach((item, i) => {
        plan.push({
          menu: btn.dataset.menuBtn,
          index: i,
          label: item.textContent.trim().replace(/\s+/g, " "),
          disabled: item.getAttribute("aria-disabled") === "true",
        });
      });
    });
    return plan;
  });

  const menuSweep = [];
  const menuDead = [];
  const menuDisabled = [];
  for (const entry of menuPlan) {
    await reload();
    const before = await page.evaluate((menuName) => {
      const active = document.activeElement;
      return JSON.stringify({
        text: document.body.innerText,
        active: active ? active.id || active.getAttribute("data-menu-btn") || active.tagName : "",
        status: document.getElementById("status-msg").textContent,
      });
    }, entry.menu);
    await openMenu(entry.menu);
    const itemLoc = page.locator(`#menu-${entry.menu} .menu__item`).nth(entry.index);
    const liveDisabled = await itemLoc.getAttribute("aria-disabled");
    if (liveDisabled === "true") {
      menuDisabled.push(entry.label);
      continue;
    }
    await itemLoc.click();
    await wait(430);
    const after = await page.evaluate(() => {
      const active = document.activeElement;
      const dialog = document.querySelector("dialog[open]");
      return JSON.stringify({
        text: document.body.innerText,
        active: active ? active.id || active.getAttribute("data-menu-btn") || active.tagName : "",
        status: document.getElementById("status-msg").textContent,
        dialog: !!dialog,
        windowHidden: document.getElementById("app-window").hidden,
      });
    });
    const changed = before !== after;
    menuSweep.push({ menu: entry.menu, label: entry.label, changed });
    if (!changed) menuDead.push(entry);
  }

  results.workingControls = {
    pass: controlList.length >= 18 && dead.length === 0,
    total: controlList.length,
    changed: sweep.filter((s) => s.changed).length,
    dead,
    controls: sweep.map((s) => `${s.label}${s.changed ? " -> changed" : " -> NO CHANGE"}`),
  };
  results.menuItems = {
    pass: menuPlan.length === 11 && menuDead.length === 0 && menuDisabled.join("|") === "Undo last move",
    total: menuPlan.length,
    checked: menuSweep.length,
    dead: menuDead,
    intentionallyDisabled: menuDisabled,
    items: menuSweep.map((s) => `${s.menu}: ${s.label}${s.changed ? " -> changed" : " -> NO CHANGE"}`),
  };
  results.deadControls = {
    pass: dead.length === 0 && menuDead.length === 0,
    count: dead.length + menuDead.length,
    controlsChecked: controlList.length + menuSweep.length,
    disabledControls: menuDisabled,
    dead: [...dead, ...menuDead],
  };

  /* ---- 11. Copy and labels ---- */
  await reload();
  const copy = await page.evaluate(() => {
    const vis = (el) => {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    };
    const controls = Array.from(document.querySelectorAll('button, a[href], [role="button"]'))
      .filter(vis)
      .map((el) => (el.innerText || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " "));
    const vague = ["get started", "learn more", "submit", "continue", "click here", "read more", "see more", "find out more", "ok", "go", "button", "coming soon"];
    const bodyText = document.body.innerText;
    const stripTexts = Array.from(document.querySelectorAll("[data-strip]")).map((s) => s.innerText.replace(/\s+/g, " ").trim());
    // Open the About dialog copy too.
    const dialog = document.getElementById("about-dialog");
    const dialogText = dialog ? dialog.innerText.replace(/\s+/g, " ").trim() : "";
    return {
      controls,
      vagueLabels: controls.filter((label) => vague.includes(label.toLowerCase())),
      lorem: /lorem ipsum|dolor sit amet|consectetur adipiscing/i.test(bodyText + " " + dialogText),
      placeholderNames: /\b(acme|john doe|jane doe|company name|item 1|item 01|sample text)\b/i.test(bodyText + " " + dialogText),
      headlines: Array.from(document.querySelectorAll("h1, h2")).filter(vis).map((h) => h.textContent.trim().replace(/\s+/g, " ")),
      sampleLabels: Array.from(document.querySelectorAll(".tag--sample")).filter(vis).map((t) => t.textContent.trim()),
      stripTexts,
      statusBar: document.querySelector(".statusbar").innerText.replace(/\s+/g, " ").trim(),
    };
  });
  const needCopy = [
    "Move to grid",
    "Launch",
    "File strip",
    "Add to waiting",
    "Sync tower log",
    "Reset demo",
    "Log a flight",
    "Show Waiting bay",
    "Minimize window",
    "Maximize window",
    "Close window",
  ];
  const missingCopy = needCopy.filter((label) => !copy.controls.includes(label));
  results.copyLabels = {
    pass:
      copy.vagueLabels.length === 0 &&
      copy.lorem === false &&
      copy.placeholderNames === false &&
      missingCopy.length === 0 &&
      copy.headlines.includes("Today's launch queue") &&
      copy.headlines.includes("Log a launch") &&
      copy.sampleLabels.includes("Sample data") &&
      copy.stripTexts.some((t) => t.toLowerCase().includes("g-ckz") && t.toLowerCase().includes("mia fraser") && t.toLowerCase().includes("winch")) &&
      copy.stripTexts.some((t) => t.toLowerCase().includes("g-ldn") && t.toLowerCase().includes("sam okafor")) &&
      copy.statusBar.includes("Local demo") &&
      copy.statusBar.includes("sample data, resets on reload"),
    controls: copy.controls,
    missingCopy,
    vagueLabels: copy.vagueLabels,
    lorem: copy.lorem,
    placeholderNames: copy.placeholderNames,
    headlines: copy.headlines,
    sampleLabels: copy.sampleLabels,
    stripTexts: copy.stripTexts,
  };

  /* ---- 12. State summary ---- */
  const statePass = {
    empty: results.filtersSearch.pass && results.emptyStates.pass,
    loading: results.sync.pass && results.sync.syncing.ariaBusy === "true" && results.sync.syncing.skeletons === 12 && results.formAdd.saving.disabled === true,
    error: results.formAdd.pass && results.formAdd.errors.summary.hidden === false && results.formAdd.duplicate.regInvalid === "true",
    disabled: results.sync.syncing.button.disabled === true && results.formAdd.saving.disabled === true && results.undoDisabled.pass,
    success: results.stripFlow.pass && results.formAdd.pass && results.sync.pass,
  };
  results.states = {
    pass: Object.values(statePass).every(Boolean),
    reached: statePass,
    empty: {
      airborneOnLoad: results.emptyStates.airborneOnLoad,
      landedAfterFiling: results.emptyStates.landedAfterFiling,
      noSearchMatch: results.filtersSearch.searchNone,
      perBaySearch: results.filtersSearch.searchPriya.emptyTitles,
    },
    loading: {
      sync: results.sync.syncing,
      formSave: results.formAdd.saving,
    },
    error: {
      formSummary: results.formAdd.errors.summary,
      fields: {
        pilot: results.formAdd.errors.pilot,
        reg: results.formAdd.errors.reg,
        glider: results.formAdd.errors.glider,
        time: results.formAdd.errors.time,
      },
      duplicate: results.formAdd.duplicate,
    },
    disabled: {
      syncButton: results.sync.syncing.button,
      submitButton: results.formAdd.saving,
      undoBeforeMove: results.undoDisabled.before,
    },
    success: {
      movedStrip: results.stripFlow.grid.status,
      filedStrip: results.stripFlow.filed.status,
      addedFlight: results.formAdd.saved.status,
      syncedLog: results.sync.synced.status,
      undoneMove: results.stripFlow.undo.status,
    },
  };

  return results;
}
