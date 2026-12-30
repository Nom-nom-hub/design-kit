// Settle — page-specific interaction and state evidence for verify.mjs.
// Runs in Chromium at 360x800 after the static measurements and screenshot.

export async function checkInteractions(page) {
  const results = {};
  const wait = (ms) => page.waitForTimeout(ms);

  const reload = async () => {
    await page.reload({ waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await wait(420);
    await page.evaluate(() => window.scrollTo(0, 0));
  };

  const readList = () =>
    page.evaluate(() => ({
      total: document.getElementById("desk-total").textContent.trim(),
      status: document.getElementById("desk-status").textContent.trim(),
      rows: Array.from(document.querySelectorAll("[data-row]")).map((row) => ({
        id: row.dataset.id,
        status: row.dataset.status,
        tag: (row.querySelector(".tag") || {}).textContent.trim(),
        stamp: !!row.querySelector(".stamp"),
        actionLabels: Array.from(row.querySelectorAll("button[data-action]")).map((b) => b.textContent.trim()),
        amount: (row.querySelector(".invoice__amount-value") || {}).textContent.trim(),
      })),
      counts: Object.fromEntries(
        Array.from(document.querySelectorAll("[data-count]")).map((el) => [el.dataset.count, el.textContent.trim()])
      ),
      emptyHidden: document.getElementById("list-empty").hidden,
      emptyTitle: document.getElementById("empty-title").textContent.trim(),
      emptyAction: document.getElementById("empty-action").textContent.trim(),
      foot: document.getElementById("ledger-foot").textContent.trim(),
      inputValue: document.getElementById("search").value,
      pressed: Object.fromEntries(
        Array.from(document.querySelectorAll("[data-filter]")).map((b) => [b.dataset.filter, b.getAttribute("aria-pressed")])
      ),
    }));

  // ---- 1. First-viewport working control + approve / reopen ----
  await reload();
  const before = await readList();
  const approveBtn = page.locator('[data-row] [data-action="approve"]').first();
  const approveBox = await approveBtn.boundingBox();
  const approveLabel = (await approveBtn.innerText()).trim();
  await approveBtn.click();
  await wait(400);
  const afterApprove = await page.evaluate(() => {
    const row = document.querySelector('[data-row][data-id="INV-2038"]');
    const stamp = row.querySelector(".stamp");
    const rect = stamp ? stamp.getBoundingClientRect() : null;
    return {
      status: row.dataset.status,
      tag: row.querySelector(".tag").textContent.trim(),
      stampVisible: !!rect && rect.width > 0 && rect.height > 0,
      stampText: stamp ? stamp.textContent.trim() : "",
      actionLabels: Array.from(row.querySelectorAll("button[data-action]")).map((b) => b.textContent.trim()),
      statusLine: document.getElementById("desk-status").textContent.trim(),
      total: document.getElementById("desk-total").textContent.trim(),
      counts: Object.fromEntries(
        Array.from(document.querySelectorAll("[data-count]")).map((el) => [el.dataset.count, el.textContent.trim()])
      ),
      focused: document.activeElement ? document.activeElement.textContent.trim() : "",
    };
  });
  await page.locator('[data-row][data-id="INV-2038"] [data-action="reopen"]').click();
  await wait(400);
  const afterReopen = await page.evaluate(() => {
    const row = document.querySelector('[data-row][data-id="INV-2038"]');
    return {
      status: row.dataset.status,
      tag: row.querySelector(".tag").textContent.trim(),
      stamp: !!row.querySelector(".stamp"),
      actionLabels: Array.from(row.querySelectorAll("button[data-action]")).map((b) => b.textContent.trim()),
      statusLine: document.getElementById("desk-status").textContent.trim(),
      total: document.getElementById("desk-total").textContent.trim(),
    };
  });
  const firstViewportControl = {
    pass:
      approveLabel === "Approve invoice" &&
      !!approveBox &&
      approveBox.y < 800 &&
      before.rows[0].status === "to-approve" &&
      afterApprove.status === "approved" &&
      afterApprove.stampVisible,
    label: approveLabel,
    selector: '[data-row][data-id="INV-2038"] [data-action="approve"]',
    inFirstViewport: !!approveBox && approveBox.y < 800,
    boxY: approveBox ? Math.round(approveBox.y) : null,
    before: { total: before.total, firstRow: before.rows[0] },
    after: afterApprove,
  };
  const approveAndReopen = {
    pass:
      afterApprove.status === "approved" &&
      afterApprove.tag === "Approved" &&
      afterApprove.stampVisible &&
      afterApprove.stampText === "Approved" &&
      afterApprove.actionLabels.join("|") === "Reopen invoice" &&
      afterApprove.total === "3 to approve · £2,528.40 waiting" &&
      afterApprove.counts["to-approve"] === "3" &&
      afterApprove.counts.approved === "2" &&
      afterApprove.statusLine === "Invoice INV-2038 from Ravenswood Paper approved." &&
      afterReopen.status === "to-approve" &&
      afterReopen.stamp === false &&
      afterReopen.total === before.total &&
      afterReopen.actionLabels.includes("Approve invoice") &&
      afterReopen.statusLine === "Invoice INV-2038 from Ravenswood Paper reopened for approval.",
    label: approveLabel,
    before: { total: before.total, status: before.rows[0].status },
    afterApprove,
    afterReopen,
  };

  results.firstViewportControl = firstViewportControl;
  results.approveAndReopen = approveAndReopen;

  // ---- 2. Put on hold and return to inbox ----
  await reload();
  await page.locator('[data-row][data-id="INV-1142"] [data-action="hold"]').click();
  await wait(350);
  const held = await page.evaluate(() => {
    const row = document.querySelector('[data-row][data-id="INV-1142"]');
    return {
      status: row.dataset.status,
      tag: row.querySelector(".tag").textContent.trim(),
      actionLabels: Array.from(row.querySelectorAll("button[data-action]")).map((b) => b.textContent.trim()),
      statusLine: document.getElementById("desk-status").textContent.trim(),
      total: document.getElementById("desk-total").textContent.trim(),
      counts: Object.fromEntries(
        Array.from(document.querySelectorAll("[data-count]")).map((el) => [el.dataset.count, el.textContent.trim()])
      ),
    };
  });
  await page.locator('[data-row][data-id="INV-1142"] [data-action="return"]').click();
  await wait(350);
  const returned = await page.evaluate(() => {
    const row = document.querySelector('[data-row][data-id="INV-1142"]');
    return {
      status: row.dataset.status,
      tag: row.querySelector(".tag").textContent.trim(),
      actionLabels: Array.from(row.querySelectorAll("button[data-action]")).map((b) => b.textContent.trim()),
      statusLine: document.getElementById("desk-status").textContent.trim(),
      total: document.getElementById("desk-total").textContent.trim(),
      counts: Object.fromEntries(
        Array.from(document.querySelectorAll("[data-count]")).map((el) => [el.dataset.count, el.textContent.trim()])
      ),
    };
  });
  results.holdAndReturn = {
    pass:
      held.status === "on-hold" &&
      held.tag === "On hold" &&
      held.actionLabels.join("|") === "Approve invoice|Return to inbox" &&
      held.counts["on-hold"] === "1" &&
      held.counts["to-approve"] === "3" &&
      held.total === "3 to approve · £1,680.40 waiting" &&
      held.statusLine === "Invoice INV-1142 from Halden Studio Lighting put on hold." &&
      returned.status === "to-approve" &&
      returned.tag === "To approve" &&
      returned.counts["on-hold"] === "0" &&
      returned.counts["to-approve"] === "4" &&
      returned.total === "4 to approve · £2,940.40 waiting" &&
      returned.statusLine === "Invoice INV-1142 from Halden Studio Lighting returned to the inbox.",
    labels: ["Put on hold", "Return to inbox"],
    held,
    returned,
  };

  // ---- 3. Filters and the designed empty states ----
  await reload();
  await page.locator('[data-filter="on-hold"]').click();
  await wait(200);
  const onHold = await readList();
  await page.locator("#empty-action").click();
  await wait(200);
  const afterEmptyAction = await readList();
  await page.locator('[data-filter="approved"]').click();
  await wait(200);
  const approvedOnly = await readList();
  await page.locator('[data-filter="to-approve"]').click();
  await wait(200);
  const toApproveOnly = await readList();
  await page.locator('[data-filter="all"]').click();
  await wait(200);
  const allAgain = await readList();
  results.filters = {
    pass:
      onHold.rows.length === 0 &&
      onHold.emptyHidden === false &&
      onHold.emptyTitle === "No invoices on hold." &&
      onHold.emptyAction === "Show all invoices" &&
      onHold.pressed["on-hold"] === "true" &&
      onHold.counts["on-hold"] === "0" &&
      onHold.foot === "Showing 0 of 5 invoices" &&
      afterEmptyAction.rows.length === 5 &&
      afterEmptyAction.emptyHidden === true &&
      afterEmptyAction.pressed.all === "true" &&
      approvedOnly.rows.length === 1 &&
      approvedOnly.rows[0].id === "INV-1099" &&
      toApproveOnly.rows.length === 4 &&
      allAgain.rows.length === 5 &&
      allAgain.counts.all === "5",
    emptyState: {
      filter: "on-hold",
      title: onHold.emptyTitle,
      body: await page.evaluate(() => document.getElementById("empty-body").textContent.trim()),
      action: onHold.emptyAction,
      foot: onHold.foot,
    },
    afterEmptyAction: { rows: afterEmptyAction.rows.length, pressedAll: afterEmptyAction.pressed.all },
    counts: { approved: approvedOnly.rows.length, toApprove: toApproveOnly.rows.length, all: allAgain.rows.length },
  };

  // ---- 4. Search and the no-match empty state ----
  await reload();
  await page.fill("#search", "zzz");
  await wait(200);
  const noMatch = await readList();
  await page.locator("#empty-action").click();
  await wait(200);
  const cleared = await readList();
  await page.fill("#search", "copper");
  await wait(200);
  const copper = await readList();
  results.search = {
    pass:
      noMatch.rows.length === 0 &&
      noMatch.emptyHidden === false &&
      noMatch.emptyTitle === "No invoices match “zzz”." &&
      noMatch.emptyAction === "Clear search" &&
      cleared.rows.length === 5 &&
      cleared.inputValue === "" &&
      cleared.emptyHidden === true &&
      copper.rows.length === 1 &&
      copper.rows[0].id === "INV-774",
    noMatch: { title: noMatch.emptyTitle, action: noMatch.emptyAction, rows: noMatch.rows.length },
    cleared: { rows: cleared.rows.length, inputValue: cleared.inputValue },
    copper: { rows: copper.rows.map((r) => r.id) },
  };

  // ---- 5. Sync inbox: loading, disabled controls, status line ----
  await reload();
  await page.locator("#sync-btn").click();
  await wait(140);
  const syncing = await page.evaluate(() => ({
    label: document.getElementById("sync-label").textContent.trim(),
    disabled: document.getElementById("sync-btn").disabled,
    spinnerVisible: (() => {
      const s = document.querySelector("#sync-btn .spinner");
      const r = s.getBoundingClientRect();
      return getComputedStyle(s).display !== "none" && r.width > 0 && r.height > 0;
    })(),
    loadingHidden: document.getElementById("list-loading").hidden,
    skeletonRows: document.querySelectorAll("#list-loading .skeleton__row").length,
    listHidden: document.getElementById("invoice-list").hidden,
    busy: document.getElementById("list-wrap").getAttribute("aria-busy"),
    filterDisabled: Array.from(document.querySelectorAll("[data-filter]")).every((b) => b.disabled),
    searchDisabled: document.getElementById("search").disabled,
    foot: document.getElementById("ledger-foot").textContent.trim(),
  }));
  await wait(850);
  const synced = await page.evaluate(() => ({
    label: document.getElementById("sync-label").textContent.trim(),
    disabled: document.getElementById("sync-btn").disabled,
    loadingHidden: document.getElementById("list-loading").hidden,
    listHidden: document.getElementById("invoice-list").hidden,
    busy: document.getElementById("list-wrap").getAttribute("aria-busy"),
    filterDisabled: Array.from(document.querySelectorAll("[data-filter]")).some((b) => b.disabled),
    searchDisabled: document.getElementById("search").disabled,
    foot: document.getElementById("ledger-foot").textContent.trim(),
    rows: document.querySelectorAll("[data-row]").length,
    statusLine: document.getElementById("desk-status").textContent.trim(),
    statusFocused: document.activeElement && document.activeElement.id === "sync-btn",
  }));
  results.sync = {
    pass:
      syncing.label === "Checking inbox…" &&
      syncing.disabled === true &&
      syncing.spinnerVisible === true &&
      syncing.loadingHidden === false &&
      syncing.skeletonRows === 3 &&
      syncing.listHidden === true &&
      syncing.busy === "true" &&
      syncing.filterDisabled === true &&
      syncing.searchDisabled === true &&
      syncing.foot === "Checking the inbox…" &&
      synced.label === "Sync inbox" &&
      synced.disabled === false &&
      synced.loadingHidden === true &&
      synced.listHidden === false &&
      synced.busy === "false" &&
      synced.filterDisabled === false &&
      synced.searchDisabled === false &&
      synced.rows === 5 &&
      synced.foot === "Showing 5 of 5 invoices" &&
      /^Inbox checked at \d{2}:\d{2} — no new invoices\. 5 in the desk\.$/.test(synced.statusLine) &&
      synced.statusFocused === true,
    syncing,
    synced,
  };

  // ---- 6. Log an invoice: errors, duplicate, saving/disabled, success ----
  await reload();
  await page.locator("#add-submit").click();
  await wait(160);
  const emptyErrors = await page.evaluate(() => ({
    summary: document.getElementById("form-error").textContent.trim(),
    summaryHidden: document.getElementById("form-error").hidden,
    supplier: document.getElementById("e-supplier").textContent.trim(),
    number: document.getElementById("e-number").textContent.trim(),
    amount: document.getElementById("e-amount").textContent.trim(),
    due: document.getElementById("e-due").textContent.trim(),
    invalid: ["f-supplier", "f-number", "f-amount", "f-due"].every((id) => document.getElementById(id).getAttribute("aria-invalid") === "true"),
    focused: document.activeElement ? document.activeElement.id : "",
  }));
  await page.fill("#f-supplier", "Larkspur Framing");
  await page.fill("#f-number", "INV-2038");
  await page.fill("#f-amount", "96.50");
  await page.fill("#f-due", "2027-01-19");
  await page.locator("#add-submit").click();
  await wait(160);
  const duplicate = await page.evaluate(() => ({
    summary: document.getElementById("form-error").textContent.trim(),
    number: document.getElementById("e-number").textContent.trim(),
    numberInvalid: document.getElementById("f-number").getAttribute("aria-invalid"),
    otherInvalid: ["f-supplier", "f-amount", "f-due"].map((id) => document.getElementById(id).getAttribute("aria-invalid")),
    focused: document.activeElement ? document.activeElement.id : "",
  }));
  await page.fill("#f-number", "LF-330");
  await page.locator("#add-submit").click();
  await wait(110);
  const saving = await page.evaluate(() => ({
    label: document.getElementById("add-submit").textContent.trim(),
    disabled: document.getElementById("add-submit").disabled,
    successHidden: document.getElementById("form-success").hidden,
  }));
  await wait(520);
  const savedList = await readList();
  const savedForm = await page.evaluate(() => ({
    success: document.getElementById("form-success").textContent.trim(),
    successHidden: document.getElementById("form-success").hidden,
    successFocused: document.activeElement && document.activeElement.id === "form-success",
    submitLabel: document.getElementById("add-submit").textContent.trim(),
    submitDisabled: document.getElementById("add-submit").disabled,
    supplierValue: document.getElementById("f-supplier").value,
    numberValue: document.getElementById("f-number").value,
    amountValue: document.getElementById("f-amount").value,
    dueValue: document.getElementById("f-due").value,
    formErrorHidden: document.getElementById("form-error").hidden,
  }));
  results.formAdd = {
    pass:
      emptyErrors.summaryHidden === false &&
      emptyErrors.summary === "Fix 4 fields before adding this invoice: supplier, invoice number, amount, due date." &&
      emptyErrors.supplier === "Enter the supplier name." &&
      emptyErrors.number === "Enter the invoice number." &&
      emptyErrors.amount === "Enter the amount, for example 412.00." &&
      emptyErrors.due === "Pick a due date, for example 2027-01-20." &&
      emptyErrors.invalid === true &&
      emptyErrors.focused === "f-supplier" &&
      duplicate.summary === "Fix 1 field before adding this invoice: invoice number." &&
      duplicate.number === "INV-2038 is already in the desk. Use the number printed on the invoice." &&
      duplicate.numberInvalid === "true" &&
      duplicate.focused === "f-number" &&
      saving.label === "Saving…" &&
      saving.disabled === true &&
      saving.successHidden === true &&
      savedForm.success === "Added LF-330 from Larkspur Framing to the inbox." &&
      savedForm.successHidden === false &&
      savedForm.submitLabel === "Add to inbox" &&
      savedForm.submitDisabled === false &&
      savedForm.supplierValue === "" &&
      savedForm.numberValue === "" &&
      savedForm.formErrorHidden === true &&
      savedList.rows.length === 6 &&
      savedList.rows[0].id === "LF-330" &&
      savedList.rows[0].status === "to-approve" &&
      savedList.rows[0].amount === "£96.50" &&
      savedList.total === "5 to approve · £3,036.90 waiting" &&
      savedList.counts["to-approve"] === "5" &&
      savedList.status === "Invoice LF-330 from Larkspur Framing added to the inbox." &&
      savedList.foot === "Showing 6 of 6 invoices",
    errors: emptyErrors,
    duplicate,
    saving,
    saved: { rows: savedList.rows.length, firstRow: savedList.rows[0], total: savedList.total, form: savedForm },
  };

  // ---- 7. Import a supplier list: list error banner, partial add, success ----
  await reload();
  await page.locator("#import-panel summary").click();
  await wait(140);
  await page.fill(
    "#import-text",
    "Larkspur Framing, LF-330, 96.00, 2027-01-19\nNorthlight Photographic, NL-508, twelve pounds, 2027-01-22"
  );
  await page.locator("#import-submit").click();
  await wait(220);
  const badImport = await page.evaluate(() => ({
    errorHidden: document.getElementById("import-error").hidden,
    errorText: document.getElementById("import-error").textContent.trim(),
    errorFocused: document.activeElement && document.activeElement.id === "import-error",
    successHidden: document.getElementById("import-success").hidden,
    ids: Array.from(document.querySelectorAll("[data-row]")).map((row) => row.dataset.id),
    total: document.getElementById("desk-total").textContent.trim(),
    status: document.getElementById("desk-status").textContent.trim(),
  }));
  await page.fill("#import-text", "Northlight Photographic, NL-508, 240.00, 2027-01-22");
  await page.locator("#import-submit").click();
  await wait(220);
  const fixedImport = await readList();
  const fixedForm = await page.evaluate(() => ({
    errorHidden: document.getElementById("import-error").hidden,
    successHidden: document.getElementById("import-success").hidden,
    success: document.getElementById("import-success").textContent.trim(),
  }));
  results.import = {
    pass:
      badImport.errorHidden === false &&
      badImport.errorText ===
        "Line 2: “twelve pounds” is not an amount. Use digits, for example 184.50." &&
      badImport.errorFocused === true &&
      badImport.successHidden === true &&
      badImport.ids.length === 6 &&
      badImport.ids.includes("LF-330") &&
      !badImport.ids.includes("NL-508") &&
      badImport.total === "5 to approve · £3,036.40 waiting" &&
      badImport.status === "Imported 1 invoice from the supplier list." &&
      fixedForm.errorHidden === true &&
      fixedForm.successHidden === false &&
      fixedForm.success === "Imported 1 invoice from the supplier list." &&
      fixedImport.rows.length === 7 &&
      fixedImport.rows[0].id === "NL-508" &&
      fixedImport.rows[0].amount === "£240.00" &&
      fixedImport.rows[0].status === "to-approve" &&
      fixedImport.total === "6 to approve · £3,276.40 waiting" &&
      fixedImport.counts["to-approve"] === "6" &&
      fixedImport.foot === "Showing 7 of 7 invoices",
    badImport,
    fixedImport: { rows: fixedImport.rows.length, firstRow: fixedImport.rows[0], total: fixedImport.total, form: fixedForm },
  };

  // ---- 8. Every visible control does something (reload before each control) ----
  const controlQuery = 'button, a[href], summary, [role="button"]';
  const visibleInPage = () =>
    page.evaluate((selector) => {
      const visible = (el) => {
        const cs = getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden") return false;
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      };
      return Array.from(document.querySelectorAll(selector))
        .filter(visible)
        .map((el, index) => ({
          index,
          label: (el.innerText || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ").slice(0, 50),
          selector:
            el.tagName.toLowerCase() +
            (el.id ? "#" + el.id : "") +
            (el.dataset.filter ? `[data-filter="${el.dataset.filter}"]` : "") +
            (el.dataset.action ? `[data-action="${el.dataset.action}"]` : ""),
        }));
    }, controlQuery);

  const snapshot = () =>
    page.evaluate(() => ({
      text: document.body.innerText,
      hash: location.hash,
      scrollY: Math.round(window.scrollY),
      detailsOpen: document.getElementById("import-panel").open,
    }));

  await reload();
  const freshControls = await visibleInPage();
  const sweep = [];
  for (const control of freshControls) {
    await reload();
    if (control.selector === 'button[data-filter="all"]') {
      // The All filter is already active on load; use it the way a person would:
      // from another filter (On hold) back to All.
      await page.evaluate(() => document.querySelector('[data-filter="on-hold"]').click());
      await wait(160);
    }
    const beforeSnap = await snapshot();
    await page.evaluate(
      ({ selector, index }) => {
        const visible = (el) => {
          const cs = getComputedStyle(el);
          if (cs.display === "none" || cs.visibility === "hidden") return false;
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0;
        };
        const el = Array.from(document.querySelectorAll(selector)).filter(visible)[index];
        if (el) el.click();
      },
      { selector: controlQuery, index: control.index }
    );
    await wait(380);
    const afterSnap = await snapshot();
    const changed = JSON.stringify(beforeSnap) !== JSON.stringify(afterSnap);
    sweep.push({ label: control.label, selector: control.selector, changed });
  }

  // Controls that only appear when the import panel is open.
  await reload();
  await page.evaluate(() => document.querySelector("#import-panel summary").click());
  await wait(140);
  const importControls = await page.evaluate(() => {
    const visible = (el) => {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    };
    return Array.from(document.querySelectorAll("#import-panel button"))
      .filter(visible)
      .map((el, index) => ({
        index,
        label: (el.innerText || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ").slice(0, 50),
      }));
  });
  for (const control of importControls) {
    await reload();
    await page.evaluate(() => document.querySelector("#import-panel summary").click());
    await wait(140);
    const beforeSnap = await snapshot();
    await page.evaluate((index) => {
      const visible = (el) => {
        const cs = getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden") return false;
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      };
      const el = Array.from(document.querySelectorAll("#import-panel button")).filter(visible)[index];
      if (el) el.click();
    }, control.index);
    await wait(380);
    const afterSnap = await snapshot();
    sweep.push({
      label: control.label,
      selector: "details#import-panel button",
      changed: JSON.stringify(beforeSnap) !== JSON.stringify(afterSnap),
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
    groups: ["approveAndReopen", "holdAndReturn", "filters", "search", "sync", "formAdd", "import"],
  };

  // ---- 9. Copy pass: control labels, headlines, no filler or placeholder names ----
  await reload();
  const copy = await page.evaluate(() => {
    const visible = (el) => {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    };
    const controls = Array.from(document.querySelectorAll('button, a[href], summary, [role="button"]'))
      .filter(visible)
      .map((el) => (el.innerText || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " "));
    const vague = ["get started", "learn more", "submit", "continue", "click here", "read more", "see more", "find out more", "ok", "go", "button", "coming soon"];
    const bodyText = document.body.innerText;
    return {
      controls,
      vagueLabels: controls.filter((label) => vague.includes(label.toLowerCase())),
      lorem: /lorem ipsum|dolor sit amet|consectetur adipiscing/i.test(bodyText),
      placeholderNames: /\b(acme|john doe|jane doe|company name|item 1|item 01|sample text)\b/i.test(bodyText),
      headlines: Array.from(document.querySelectorAll("h1, h2")).map((h) => h.textContent.trim().replace(/\s+/g, " ")),
      sampleLabel: Array.from(document.querySelectorAll(".tag--plain")).map((t) => t.textContent.trim()),
    };
  });
  results.copyLabels = {
    pass:
      copy.vagueLabels.length === 0 &&
      copy.lorem === false &&
      copy.placeholderNames === false &&
      copy.controls.includes("Approve invoice") &&
      copy.controls.includes("Put on hold") &&
      copy.controls.includes("Sync inbox") &&
      copy.controls.includes("Add to inbox") &&
      copy.controls.includes("Import a supplier list") &&
      copy.controls.includes("Show all invoices") === false &&
      copy.headlines.includes("Invoice inbox") &&
      copy.headlines.includes("Log an invoice") &&
      copy.sampleLabel.includes("Sample data"),
    controls: copy.controls,
    vagueLabels: copy.vagueLabels,
    lorem: copy.lorem,
    placeholderNames: copy.placeholderNames,
    headlines: copy.headlines,
  };

  const statePass = {
    empty: results.filters.pass && results.search.pass,
    loading: results.sync.pass && results.sync.syncing.loadingHidden === false,
    error: results.formAdd.pass && results.formAdd.errors.summaryHidden === false && results.import.badImport.errorHidden === false,
    disabled: results.sync.pass && results.sync.syncing.disabled === true && results.formAdd.saving.disabled === true,
    success: results.approveAndReopen.pass && results.formAdd.pass && results.import.pass,
  };
  results.states = {
    pass: Object.values(statePass).every(Boolean),
    reached: statePass,
    empty: {
      filter: results.filters.emptyState,
      noMatch: results.search.noMatch,
    },
    loading: {
      selector: "#list-loading .skeleton__row x3",
      duringSync: results.sync.syncing,
      afterSync: results.sync.synced.statusLine,
    },
    error: {
      form: results.formAdd.errors.summary,
      duplicate: results.formAdd.duplicate.number,
      importBanner: results.import.badImport.errorText,
    },
    disabled: {
      syncButton: results.sync.syncing,
      saveButton: results.formAdd.saving,
      filtersDuringSync: results.sync.syncing.filterDisabled,
      countStepper: "n/a: no stepper on this screen",
    },
    success: {
      approve: results.approveAndReopen.afterApprove.statusLine,
      add: results.formAdd.saved.form.success,
      import: results.import.fixedImport.form.success,
    },
  };

  return results;
}
