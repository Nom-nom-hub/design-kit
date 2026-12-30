/* Updraft — gliding club launch queue desktop app
   Vanilla JS, no network, no persistence. Sample data resets on reload. */
(() => {
  "use strict";

  const BAYS = ["waiting", "grid", "airborne", "landed"];
  const BAY_LABEL = { waiting: "Waiting", grid: "Grid", airborne: "Airborne", landed: "Landed" };
  const NEXT_BAY = { waiting: "grid", grid: "airborne", airborne: "landed", landed: "filed" };
  const ACTION_LABEL = { waiting: "Move to grid", grid: "Launch", airborne: "Land", landed: "File strip" };
  const DEFAULT_TIME = "10:45";
  const DEFAULT_LAUNCH = "Winch";
  const FIRST_NEW_SEQ = 16;
  const SYNC_MS = 720;
  const SAVE_MS = 420;

  const INITIAL = [
    { id: "ST-014", bay: "waiting", time: "10:20", reg: "G-CKZ", glider: "ASK 21", pilot: "Mia Fraser", kind: "Dual instruction", launch: "Winch" },
    { id: "ST-015", bay: "waiting", time: "10:35", reg: "G-DHK", glider: "K21", pilot: "Tom Reid", kind: "Solo", launch: "Winch" },
    { id: "ST-013", bay: "grid", time: "10:10", reg: "G-BTX", glider: "Discus 2", pilot: "Priya Shah", kind: "Solo", launch: "Aero tow" },
    { id: "ST-011", bay: "landed", time: "09:05", reg: "G-LDN", glider: "Junior", pilot: "Sam Okafor", kind: "Dual instruction", launch: "Winch" },
    { id: "ST-012", bay: "landed", time: "09:20", reg: "G-WRP", glider: "LS4", pilot: "Jo Ellis", kind: "Solo", launch: "Aero tow" },
  ];

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const appWindow = $("#app-window");
  const deskMinimized = $("#desk-minimized");
  const deskClosed = $("#desk-closed");
  const restoreMinBtn = $("#restore-min-btn");
  const reopenBtn = $("#reopen-btn");
  const winMin = $("#win-min");
  const winMax = $("#win-max");
  const winClose = $("#win-close");
  const menuButtons = $$("[data-menu-btn]");
  const menuItems = $$(".menu__item");
  const undoItem = $("#undo-menu-item");
  const searchInput = $("#search");
  const viewButtons = $$(".view-btn");
  const logFlightBtn = $("#log-flight-btn");
  const syncBtn = $("#sync-btn");
  const syncLabel = $("#sync-label");
  const resetBtn = $("#reset-btn");
  const board = $("#board");
  const baysEl = $("#bays");
  const boardEmpty = $("#board-empty");
  const boardEmptyHeading = $("#board-empty-heading");
  const boardSub = $("#board-sub");
  const clearSearchBtn = $("#clear-search-btn");
  const bayEls = {};
  const bayLists = {};
  const bayCounts = {};
  const baySkeletons = {};
  BAYS.forEach((bay) => {
    bayEls[bay] = $(`.bay[data-bay="${bay}"]`);
    bayLists[bay] = $(`[data-bay-list="${bay}"]`);
    bayCounts[bay] = $(`[data-bay-count="${bay}"]`);
    baySkeletons[bay] = $(`[data-bay-skeleton="${bay}"]`);
  });
  const launchForm = $("#launch-form");
  const launchError = $("#launch-error");
  const launchSubmit = $("#launch-submit");
  const pilot = $("#pilot");
  const reg = $("#reg");
  const glider = $("#glider");
  const launchType = $("#launch-type");
  const launchTime = $("#launch-time");
  const fieldInputs = [
    { input: pilot, error: $("#pilot-error") },
    { input: reg, error: $("#reg-error") },
    { input: glider, error: $("#glider-error") },
    { input: launchType, error: null },
    { input: launchTime, error: $("#launch-time-error") },
  ];
  const statusMsg = $("#status-msg");
  const stripCountEl = $("#strip-count");
  const filedCountEl = $("#filed-count");
  const aboutDialog = $("#about-dialog");
  const aboutClose = $("#about-close");
  const skipLink = $(".skip-link");

  let state = freshState();
  let history = [];
  let view = "all";
  let query = "";
  let syncing = false;
  let saving = false;
  let pendingEnter = null;
  let booting = true;
  let nextSeq = FIRST_NEW_SEQ;

  function freshState() {
    return { strips: INITIAL.map((s) => ({ ...s })), filed: [] };
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function stripWord(n) {
    return n === 1 ? "strip" : "strips";
  }

  function onBoard() {
    return state.strips.length;
  }

  function byTime(a, b) {
    return a.time.localeCompare(b.time) || a.id.localeCompare(b.id);
  }

  function matchesQuery(strip) {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return [strip.id, strip.reg, strip.glider, strip.pilot, strip.kind, strip.launch, strip.time, BAY_LABEL[strip.bay]]
      .join(" ")
      .toLowerCase()
      .includes(q);
  }

  function setStatus(message) {
    statusMsg.textContent = message;
  }

  function airArt() {
    const holder = document.createElement("div");
    holder.innerHTML =
      '<svg class="bay-empty__art" viewBox="0 0 180 112" role="img" aria-labelledby="air-art-title air-art-desc">' +
      '<title id="air-art-title">A glider climbing away on the tow line</title>' +
      '<desc id="air-art-desc">A hand-drawn sailplane climbs over two hills with the tow rope still trailing behind it.</desc>' +
      '<circle class="art-sun" cx="148" cy="24" r="13"/>' +
      '<path class="art-cloud" d="M26 32c1-7 10-9 14-4 5-4 13-1 13 5 5 0 7 3 6 6H22c-3-1-3-6 4-7z"/>' +
      '<path class="art-hill art-hill--back" d="M0 86c24-22 44-24 64-10 16 10 32 10 48-2 18-14 40-10 68 10v28H0z"/>' +
      '<path class="art-hill art-hill--front" d="M0 98c26-12 48-10 70 0 28 10 58 6 82-4 10-4 20-4 28 0v18H0z"/>' +
      '<path class="art-rope" d="M22 95c30-8 54-22 82-34"/>' +
      '<g class="art-glider" transform="translate(86 18) rotate(-16) scale(1.12)">' +
      '<path class="art-body" d="M18 2c2 0 3.2 2 3.2 5v10.8L41 24v4.4l-19.8-2.6v11.8L29 42.4v4.6L18 44.2 7 47v-4.6l7.8-4.8V25.8L-5 28.4V24l19.8-6.2V7C14.8 4 16 2 18 2z"/>' +
      '<path class="art-canopy" d="M15.6 10.4c0-2.2 4.8-2.2 4.8 0v4.2h-4.8z"/>' +
      "</g></svg>";
    return holder.firstElementChild;
  }

  function buildBayEmpty(bay, searchTerm) {
    const box = el("div", "bay-empty");
    if (searchTerm) {
      box.appendChild(el("h3", "bay-empty__title", `No match in ${BAY_LABEL[bay]}.`));
      box.appendChild(el("p", "bay-empty__body", `No strip in ${BAY_LABEL[bay]} matches “${searchTerm}”. Clear the search to see the rest.`));
      const btn = el("button", "btn", "Clear search");
      btn.type = "button";
      btn.dataset.emptyCmd = "clear-search";
      box.appendChild(btn);
      return box;
    }
    const copy = {
      waiting: {
        title: "No gliders waiting.",
        body: "Log a launch above, or press Undo last move to bring a strip back.",
        cta: "Log a flight",
        cmd: "log-flight",
      },
      grid: {
        title: "Nothing on the grid.",
        body: "Move a waiting strip to Grid when the cable is ready.",
        cta: "Show Waiting bay",
        cmd: "view",
        view: "waiting",
      },
      airborne: {
        title: "No gliders airborne.",
        body: "Move a strip to Grid, then press Launch.",
        cta: "Show Waiting bay",
        cmd: "view",
        view: "waiting",
      },
      landed: {
        title: "No flights landed yet.",
        body: "Land an airborne strip and it files here.",
        cta: "Show Airborne bay",
        cmd: "view",
        view: "airborne",
      },
    }[bay];
    if (bay === "airborne") box.appendChild(airArt());
    box.appendChild(el("h3", "bay-empty__title", copy.title));
    box.appendChild(el("p", "bay-empty__body", copy.body));
    const btn = el("button", "btn", copy.cta);
    btn.type = "button";
    btn.dataset.emptyCmd = copy.cmd;
    if (copy.view) btn.dataset.emptyView = copy.view;
    box.appendChild(btn);
    return box;
  }

  function buildStrip(strip) {
    const article = el("article", `strip strip--${strip.bay}`);
    article.dataset.strip = "";
    article.dataset.id = strip.id;
    article.dataset.bay = strip.bay;

    const meta = el("div", "strip__meta");
    meta.appendChild(el("span", "strip__time", strip.time));
    meta.appendChild(el("span", "strip__id", strip.id));
    meta.appendChild(el("span", "strip__tag", strip.launch));

    const heading = el("h3", "strip__callsign");
    heading.appendChild(document.createTextNode(strip.reg + " "));
    heading.appendChild(el("span", "strip__glider", "· " + strip.glider));

    const pilotLine = el("p", "strip__pilot", `${strip.pilot} · ${strip.kind}`);

    const action = el("button", "btn strip__action", ACTION_LABEL[strip.bay]);
    action.type = "button";
    action.dataset.action = "advance";
    action.dataset.id = strip.id;

    article.append(meta, heading, pilotLine, action);
    return article;
  }

  function render() {
    const q = query.trim().toLowerCase();
    const matchCount = state.strips.filter(matchesQuery).length;
    const noMatch = q !== "" && matchCount === 0;

    boardEmpty.hidden = !noMatch;
    baysEl.hidden = noMatch;
    if (noMatch) {
      boardEmptyHeading.textContent = `No flights match “${query.trim()}”.`;
    }

    BAYS.forEach((bay) => {
      bayEls[bay].hidden = view !== "all" && view !== bay;
      const list = bayLists[bay];
      const skeleton = baySkeletons[bay];
      list.replaceChildren();
      skeleton.replaceChildren();
      const stripsHere = state.strips.filter((s) => s.bay === bay);
      bayCounts[bay].textContent = String(stripsHere.filter(matchesQuery).length);

      if (syncing) {
        list.hidden = true;
        skeleton.hidden = false;
        for (let i = 0; i < 3; i += 1) skeleton.appendChild(el("div", "skel-strip"));
        return;
      }
      list.hidden = false;
      skeleton.hidden = true;

      const shown = stripsHere.filter(matchesQuery).sort(byTime);
      if (shown.length === 0) {
        list.appendChild(buildBayEmpty(bay, q));
        return;
      }
      shown.forEach((strip) => {
        const node = buildStrip(strip);
        if (booting) node.classList.add("is-entering");
        list.appendChild(node);
      });
    });

    const n = onBoard();
    boardSub.textContent = `Saturday 29 Dec · ${n} ${stripWord(n)} on the board`;
    stripCountEl.textContent = `${n} ${stripWord(n)}`;
    filedCountEl.textContent = String(state.filed.length);
    undoItem.setAttribute("aria-disabled", history.length > 0 ? "false" : "true");
    viewButtons.forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.view === view)));
    menuItems.forEach((item) => {
      if (item.dataset.cmd === "view") {
        item.setAttribute("aria-checked", String(item.dataset.view === view));
      }
    });
    board.setAttribute("aria-busy", syncing ? "true" : "false");

    if (pendingEnter) {
      const node = document.querySelector(`[data-strip][data-id="${pendingEnter}"]`);
      if (node) node.classList.add("is-entering");
      pendingEnter = null;
    }
    booting = false;
  }

  function focusStripAction(id) {
    const btn = document.querySelector(`[data-strip][data-id="${id}"] [data-action="advance"]`);
    if (btn) {
      btn.focus();
      return true;
    }
    return false;
  }

  function focusBayHeading(bay) {
    const heading = document.querySelector(`[data-bay-heading="${bay}"]`);
    if (heading) heading.focus();
  }

  function focusFallback(bay) {
    focusBayHeading(bay);
  }

  function pushHistory() {
    history.push({
      strips: state.strips.map((s) => ({ ...s })),
      filed: state.filed.map((s) => ({ ...s })),
    });
    if (history.length > 40) history.shift();
  }

  function advanceStrip(id) {
    if (syncing) return;
    const strip = state.strips.find((s) => s.id === id);
    if (!strip) return;
    pushHistory();
    const next = NEXT_BAY[strip.bay];
    if (next === "filed") {
      state.strips = state.strips.filter((s) => s.id !== id);
      state.filed.push(strip);
      pendingEnter = null;
      render();
      setStatus(`${strip.reg} filed. ${onBoard()} ${stripWord(onBoard())} on the board.`);
      focusBayHeading("landed");
      return;
    }
    strip.bay = next;
    if (view !== "all" && view !== next) view = next;
    pendingEnter = id;
    render();
    setStatus(`${strip.reg} moved to ${BAY_LABEL[next]}.`);
    if (!focusStripAction(id)) focusFallback(next);
  }

  function undoLastMove() {
    if (history.length === 0 || syncing) return;
    const previous = state.strips.map((s) => ({ ...s }));
    const snapshot = history.pop();
    state.strips = snapshot.strips;
    state.filed = snapshot.filed;
    const beforeById = new Map(previous.map((s) => [s.id, s.bay]));
    const restored = state.strips.find((s) => beforeById.get(s.id) !== s.bay);
    const removed = previous.find((s) => !state.strips.some((t) => t.id === s.id));
    pendingEnter = null;
    let message = "Undid the last move.";
    if (restored) {
      message = `Undid the last move: ${restored.reg} is back in ${BAY_LABEL[restored.bay]}.`;
      if (view !== "all" && view !== restored.bay) view = restored.bay;
    } else if (removed) {
      message = `Undid the last move: ${removed.reg} removed from the board.`;
    }
    render();
    setStatus(message);
    if (restored) {
      if (!focusStripAction(restored.id)) focusFallback(restored.bay);
    } else {
      focusBayHeading("waiting");
    }
  }

  function setView(next) {
    view = next;
    render();
    setStatus(view === "all" ? "Showing all bays." : `Showing ${BAY_LABEL[view]} bay only.`);
  }

  function clearSearchOnly(focusSearch) {
    query = "";
    searchInput.value = "";
    render();
    setStatus("Search cleared.");
    if (focusSearch) searchInput.focus();
  }

  function clearSearchAndFilter() {
    view = "all";
    query = "";
    searchInput.value = "";
    render();
    setStatus("Search cleared. Showing all bays.");
    searchInput.focus();
  }

  function focusLogFlight() {
    setStatus("Log a flight: enter the pilot's name.");
    pilot.focus();
  }

  function resetDemo() {
    if (syncing || saving) return;
    state = freshState();
    history = [];
    nextSeq = FIRST_NEW_SEQ;
    view = "all";
    query = "";
    searchInput.value = "";
    pendingEnter = null;
    booting = false;
    clearFormErrors();
    resetFormFields();
    render();
    setStatus("Demo reset — 5 strips back on the board.");
  }

  /* Form */

  function clearFieldError(field) {
    field.input.removeAttribute("aria-invalid");
    if (field.error) {
      field.error.hidden = true;
      field.error.textContent = "";
    }
  }

  function clearFormErrors() {
    fieldInputs.forEach(clearFieldError);
    launchError.hidden = true;
    launchError.textContent = "";
  }

  function resetFormFields() {
    pilot.value = "";
    reg.value = "";
    glider.value = "";
    launchType.value = DEFAULT_LAUNCH;
    launchTime.value = DEFAULT_TIME;
  }

  function setFieldError(field, message) {
    field.input.setAttribute("aria-invalid", "true");
    if (field.error) {
      field.error.textContent = message;
      field.error.hidden = false;
    }
  }

  function validateForm() {
    const errors = [];
    const pilotVal = pilot.value.trim();
    const regVal = reg.value.trim().toUpperCase().replace(/\s+/g, "");
    const gliderVal = glider.value.trim();
    const timeVal = launchTime.value.trim();

    if (!pilotVal) {
      errors.push({ field: fieldInputs[0], message: "Enter the pilot's name." });
    }
    if (!regVal) {
      errors.push({ field: fieldInputs[1], message: "Enter the glider registration, for example G-CKZ." });
    } else if (regVal.replace(/[^A-Z0-9]/g, "").length < 4) {
      errors.push({ field: fieldInputs[1], message: "That registration is too short. Use the letters and numbers on the fuselage, for example G-CKZ." });
    } else if (state.strips.some((s) => s.reg.toUpperCase() === regVal)) {
      errors.push({ field: fieldInputs[1], message: `${regVal} is already on the board. File its strip or use another registration.` });
    }
    if (!gliderVal) {
      errors.push({ field: fieldInputs[2], message: "Enter the glider type, for example ASK 21." });
    }
    if (!timeVal) {
      errors.push({ field: fieldInputs[4], message: "Enter a launch time, for example 10:45." });
    }
    return { errors, values: { pilot: pilotVal, reg: regVal, glider: gliderVal, launch: launchType.value, time: timeVal } };
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (saving || syncing) return;
    clearFormErrors();
    const { errors, values } = validateForm();
    if (errors.length > 0) {
      errors.forEach(({ field, message }) => setFieldError(field, message));
      launchError.textContent =
        errors.length === 1
          ? "One field needs a fix before this launch can be added."
          : `${errors.length} fields need a fix before this launch can be added.`;
      launchError.hidden = false;
      setStatus(`Launch not added: ${errors.length} ${errors.length === 1 ? "field needs" : "fields need"} a fix.`);
      errors[0].field.input.focus();
      return;
    }

    saving = true;
    launchSubmit.disabled = true;
    launchSubmit.textContent = "Adding…";
    setStatus("Adding launch to Waiting…");
    await wait(SAVE_MS);
    saving = false;
    launchSubmit.disabled = false;
    launchSubmit.textContent = "Add to waiting";

    pushHistory();
    const id = `ST-${String(nextSeq).padStart(3, "0")}`;
    nextSeq += 1;
    const strip = {
      id,
      bay: "waiting",
      time: values.time,
      reg: values.reg,
      glider: values.glider,
      pilot: values.pilot,
      kind: "Logged at the desk",
      launch: values.launch,
    };
    state.strips.push(strip);
    if (view !== "all" && view !== "waiting") view = "waiting";
    query = "";
    searchInput.value = "";
    pendingEnter = id;
    resetFormFields();
    render();
    setStatus(`Added ${strip.reg} · ${strip.glider} to Waiting.`);
    pilot.focus();
  }

  /* Window controls */

  function minimizeWindow() {
    closeAllMenus();
    appWindow.hidden = true;
    deskClosed.hidden = true;
    deskMinimized.hidden = false;
    restoreMinBtn.focus();
  }

  function restoreMinimized() {
    deskMinimized.hidden = true;
    appWindow.hidden = false;
    winMin.focus();
  }

  function toggleMaximize() {
    const maximized = appWindow.classList.toggle("is-maximized");
    winMax.setAttribute("aria-pressed", String(maximized));
    winMax.setAttribute("aria-label", maximized ? "Restore window size" : "Maximize window");
    setStatus(maximized ? "Window maximized to the desk." : "Window restored to windowed size.");
    winMax.focus();
  }

  function closeWindow() {
    closeAllMenus();
    appWindow.hidden = true;
    deskMinimized.hidden = true;
    deskClosed.hidden = false;
    reopenBtn.focus();
  }

  function reopenWindow() {
    deskClosed.hidden = true;
    deskMinimized.hidden = true;
    appWindow.hidden = false;
    winClose.focus();
  }

  /* Menus */

  function closeAllMenus(exceptName) {
    menuButtons.forEach((btn) => {
      const open = Boolean(exceptName) && btn.dataset.menuBtn === exceptName;
      btn.setAttribute("aria-expanded", String(open));
      const menu = document.getElementById(btn.getAttribute("aria-controls"));
      if (menu) menu.hidden = !open;
    });
  }

  function toggleMenu(name) {
    const btn = menuButtons.find((b) => b.dataset.menuBtn === name);
    if (!btn) return;
    const isOpen = btn.getAttribute("aria-expanded") === "true";
    closeAllMenus(isOpen ? null : name);
  }

  function openMenuAndFocus(name, focusLast) {
    closeAllMenus(name);
    const menu = document.getElementById(`menu-${name}`);
    if (!menu) return;
    const items = $$(".menu__item", menu).filter((item) => item.getAttribute("aria-disabled") !== "true");
    if (!items.length) return;
    (focusLast ? items[items.length - 1] : items[0]).focus();
  }

  function openAbout() {
    closeAllMenus();
    if (typeof aboutDialog.showModal === "function") {
      aboutDialog.showModal();
    } else {
      aboutDialog.setAttribute("open", "");
    }
    aboutClose.focus();
  }

  function handleCommand(item) {
    const cmd = item.dataset.cmd;
    if (cmd === "log-flight") {
      closeAllMenus();
      focusLogFlight();
      return;
    }
    if (cmd === "sync") {
      closeAllMenus();
      syncTowerLog();
      return;
    }
    if (cmd === "close-window") {
      closeWindow();
      return;
    }
    if (cmd === "undo") {
      closeAllMenus();
      undoLastMove();
      return;
    }
    if (cmd === "clear-search") {
      closeAllMenus();
      clearSearchAndFilter();
      return;
    }
    if (cmd === "view") {
      closeAllMenus();
      setView(item.dataset.view);
      const btn = viewButtons.find((b) => b.dataset.view === view);
      if (btn) btn.focus();
      return;
    }
    if (cmd === "about") {
      openAbout();
    }
  }

  /* Sync */

  async function syncTowerLog() {
    if (syncing) return;
    closeAllMenus();
    syncing = true;
    syncBtn.disabled = true;
    syncBtn.classList.add("is-syncing");
    syncLabel.textContent = "Syncing…";
    setStatus("Syncing tower log…");
    render();
    await wait(SYNC_MS);
    syncing = false;
    syncBtn.disabled = false;
    syncBtn.classList.remove("is-syncing");
    syncLabel.textContent = "Sync tower log";
    render();
    setStatus(`Tower log synced — no new flights. ${onBoard()} ${stripWord(onBoard())} on the board.`);
    syncBtn.focus();
  }

  /* Events */

  winMin.addEventListener("click", minimizeWindow);
  winMax.addEventListener("click", toggleMaximize);
  winClose.addEventListener("click", closeWindow);
  restoreMinBtn.addEventListener("click", restoreMinimized);
  reopenBtn.addEventListener("click", reopenWindow);

  menuButtons.forEach((btn) => {
    btn.addEventListener("click", () => toggleMenu(btn.dataset.menuBtn));
    btn.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        closeAllMenus(btn.dataset.menuBtn);
        openMenuAndFocus(btn.dataset.menuBtn, false);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        closeAllMenus(btn.dataset.menuBtn);
        openMenuAndFocus(btn.dataset.menuBtn, true);
      }
    });
  });

  menuItems.forEach((item) => {
    item.addEventListener("click", () => handleCommand(item));
    item.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const menu = item.closest(".menu");
        const items = $$(".menu__item", menu).filter((i) => i.getAttribute("aria-disabled") !== "true");
        const index = items.indexOf(item);
        if (index === -1) return;
        const delta = event.key === "ArrowDown" ? 1 : -1;
        items[(index + delta + items.length) % items.length].focus();
      }
    });
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".menubar__group")) closeAllMenus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const openBtn = menuButtons.find((btn) => btn.getAttribute("aria-expanded") === "true");
    if (openBtn) {
      closeAllMenus();
      openBtn.focus();
    }
  });

  logFlightBtn.addEventListener("click", focusLogFlight);
  syncBtn.addEventListener("click", syncTowerLog);
  resetBtn.addEventListener("click", resetDemo);

  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => setView(btn.dataset.view));
  });

  searchInput.addEventListener("input", () => {
    query = searchInput.value;
    render();
    const q = query.trim();
    if (!q) {
      setStatus("Search cleared.");
      return;
    }
    const n = state.strips.filter(matchesQuery).length;
    setStatus(n === 0 ? `No flights match “${q}”.` : `${n} ${n === 1 ? "strip matches" : "strips match"} “${q}”.`);
  });

  clearSearchBtn.addEventListener("click", () => clearSearchOnly(true));

  baysEl.addEventListener("click", (event) => {
    const action = event.target.closest('[data-action="advance"]');
    if (action) {
      advanceStrip(action.dataset.id);
      return;
    }
    const emptyBtn = event.target.closest("[data-empty-cmd]");
    if (emptyBtn) {
      const cmd = emptyBtn.dataset.emptyCmd;
      if (cmd === "log-flight") focusLogFlight();
      else if (cmd === "clear-search") clearSearchOnly(true);
      else if (cmd === "view") {
        setView(emptyBtn.dataset.emptyView);
        const btn = viewButtons.find((b) => b.dataset.view === view);
        if (btn) btn.focus();
      }
    }
  });

  launchForm.addEventListener("submit", handleSubmit);

  fieldInputs.forEach((field) => {
    if (!field.error) return;
    field.input.addEventListener("input", () => {
      clearFieldError(field);
      if (!fieldInputs.some((f) => f.error && !f.error.hidden)) {
        launchError.hidden = true;
        launchError.textContent = "";
      }
    });
  });

  aboutClose.addEventListener("click", () => aboutDialog.close());
  aboutDialog.addEventListener("close", () => {
    const helpBtn = menuButtons.find((b) => b.dataset.menuBtn === "help");
    if (helpBtn) helpBtn.focus();
  });
  aboutDialog.addEventListener("click", (event) => {
    if (event.target === aboutDialog) aboutDialog.close();
  });

  skipLink.addEventListener("click", () => {
    const main = $("#main");
    if (main) main.focus();
  });

  render();
})();
