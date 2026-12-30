/* Settle — invoice approval desk (demo).
   Sample data lives in memory and resets on reload. No network requests. */
(() => {
  "use strict";

  const STATUS_LABEL = { "to-approve": "To approve", "on-hold": "On hold", approved: "Approved" };
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const seed = [
    { supplier: "Ravenswood Paper", number: "INV-2038", category: "Print & paper", amount: 412, due: "2027-01-08", status: "to-approve" },
    { supplier: "Halden Studio Lighting", number: "INV-1142", category: "Studio hire", amount: 1260, due: "2027-01-05", status: "to-approve" },
    { supplier: "Copperline Couriers", number: "INV-774", category: "Deliveries", amount: 148.4, due: "2027-01-12", status: "to-approve" },
    { supplier: "Juniper Type Foundry", number: "INV-2210", category: "Type licence", amount: 1120, due: "2027-02-01", status: "to-approve" },
    { supplier: "Fieldnote Print Co.", number: "INV-1099", category: "Proof prints", amount: 86, due: "2027-01-15", status: "approved" },
  ];

  const state = {
    invoices: seed.map((invoice) => ({ ...invoice })),
    filter: "all",
    query: "",
    syncing: false,
    saving: false,
    message: "",
    fresh: new Set(),
    stamp: "",
    booted: false,
  };

  const $ = (id) => document.getElementById(id);

  const els = {
    total: $("desk-total"),
    status: $("desk-status"),
    filters: Array.from(document.querySelectorAll("[data-filter]")),
    counts: Array.from(document.querySelectorAll("[data-count]")),
    search: $("search"),
    list: $("invoice-list"),
    wrap: $("list-wrap"),
    loading: $("list-loading"),
    empty: $("list-empty"),
    emptyTitle: $("empty-title"),
    emptyBody: $("empty-body"),
    emptyAction: $("empty-action"),
    foot: $("ledger-foot"),
    importError: $("import-error"),
    importText: $("import-text"),
    importSubmit: $("import-submit"),
    importSuccess: $("import-success"),
    form: $("invoice-form"),
    supplier: $("f-supplier"),
    number: $("f-number"),
    amount: $("f-amount"),
    due: $("f-due"),
    formError: $("form-error"),
    formSuccess: $("form-success"),
    submit: $("add-submit"),
    syncBtn: $("sync-btn"),
    syncLabel: $("sync-label"),
  };

  const inputs = { supplier: els.supplier, number: els.number, amount: els.amount, due: els.due };
  const fieldErrors = {
    supplier: $("e-supplier"),
    number: $("e-number"),
    amount: $("e-amount"),
    due: $("e-due"),
  };
  const fieldNames = { supplier: "supplier", number: "invoice number", amount: "amount", due: "due date" };

  const esc = (value) =>
    String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

  const money = (value) =>
    "£" + Number(value).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  function parseAmount(raw) {
    const clean = String(raw).replace(/[£,\s]/g, "");
    if (!/^\d+(\.\d{1,2})?$/.test(clean)) return null;
    return Number(clean);
  }

  function isValidDate(raw) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) return false;
    const [year, month, day] = raw.split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
  }

  function formatDue(raw) {
    if (!isValidDate(raw)) return raw;
    const [year, month, day] = raw.split("-").map(Number);
    return `${day} ${MONTHS[month - 1]} ${year}`;
  }

  const countBy = (status) => state.invoices.filter((invoice) => invoice.status === status).length;

  const waitingTotal = () =>
    state.invoices.filter((invoice) => invoice.status === "to-approve").reduce((sum, invoice) => sum + invoice.amount, 0);

  function rowHtml(invoice, index, animateAll) {
    const fresh = animateAll || state.fresh.has(invoice.number);
    const stamping = state.stamp === invoice.number;
    const classes = ["invoice"];
    if (fresh) classes.push("invoice--enter");
    if (stamping) classes.push("invoice--stamp");
    const style = fresh ? ` style="--row-order:${index}"` : "";
    const id = esc(invoice.number);
    let actions = "";
    if (invoice.status === "to-approve") {
      actions += `<button class="btn btn--approve" type="button" data-action="approve" data-id="${id}">Approve invoice</button>`;
      actions += `<button class="btn btn--outline" type="button" data-action="hold" data-id="${id}">Put on hold</button>`;
    } else if (invoice.status === "on-hold") {
      actions += `<button class="btn btn--approve" type="button" data-action="approve" data-id="${id}">Approve invoice</button>`;
      actions += `<button class="btn btn--outline" type="button" data-action="return" data-id="${id}">Return to inbox</button>`;
    } else {
      actions += `<button class="btn btn--outline" type="button" data-action="reopen" data-id="${id}">Reopen invoice</button>`;
    }
    const stamp = invoice.status === "approved" ? '<span class="stamp" aria-hidden="true">Approved</span>' : "";
    return (
      `<li class="${classes.join(" ")}" data-row data-id="${id}" data-status="${invoice.status}"${style}>` +
      `<div class="invoice__status"><span class="tag tag--${invoice.status}">${STATUS_LABEL[invoice.status]}</span>${stamp}</div>` +
      `<div class="invoice__who"><span class="invoice__supplier">${esc(invoice.supplier)}</span>` +
      `<span class="invoice__meta">${esc(invoice.number)} · ${esc(invoice.category)}</span></div>` +
      `<p class="invoice__amount"><span class="invoice__amount-value">${esc(money(invoice.amount))}</span>` +
      `<span class="invoice__amount-due">Due ${esc(formatDue(invoice.due))}</span></p>` +
      `<div class="invoice__actions">${actions}</div>` +
      `</li>`
    );
  }

  function emptyCopy() {
    const query = state.query.trim();
    if (query) {
      return {
        action: "clear-search",
        label: "Clear search",
        title: `No invoices match “${query}”.`,
        body: "Check the spelling, or search by invoice number, supplier or category.",
      };
    }
    if (state.filter === "on-hold") {
      return {
        action: "all",
        label: "Show all invoices",
        title: "No invoices on hold.",
        body: "Every logged invoice is in the inbox or approved. Pick a filter to see them.",
      };
    }
    if (state.filter === "approved") {
      return {
        action: "all",
        label: "Show all invoices",
        title: "No approved invoices yet.",
        body: "Approve an invoice and it lands here with the date stamp.",
      };
    }
    if (state.filter === "to-approve") {
      return {
        action: "all",
        label: "Show all invoices",
        title: "Nothing waiting for approval.",
        body: "Every logged invoice is approved or on hold.",
      };
    }
    return {
      action: "all",
      label: "Show all invoices",
      title: "No invoices in the desk.",
      body: "Log an invoice or import a supplier list to start the ledger.",
    };
  }

  function defaultStatus() {
    const waiting = countBy("to-approve");
    return `${plural(state.invoices.length, "invoice")} in the desk · ${waiting} waiting for approval.`;
  }

  function render() {
    const counts = {
      all: state.invoices.length,
      "to-approve": countBy("to-approve"),
      "on-hold": countBy("on-hold"),
      approved: countBy("approved"),
    };

    els.counts.forEach((el) => {
      el.textContent = String(counts[el.dataset.count]);
    });
    els.filters.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.filter === state.filter));
      btn.disabled = state.syncing;
    });
    els.search.disabled = state.syncing;

    els.total.textContent = `${counts["to-approve"]} to approve · ${money(waitingTotal())} waiting`;

    const query = state.query.trim().toLowerCase();
    const visible = state.invoices.filter((invoice) => {
      const statusOk = state.filter === "all" || invoice.status === state.filter;
      const haystack = `${invoice.supplier} ${invoice.number} ${invoice.category}`.toLowerCase();
      return statusOk && (!query || haystack.includes(query));
    });

    const animateAll = !state.booted;
    state.booted = true;

    els.list.innerHTML = visible.map((invoice, index) => rowHtml(invoice, index, animateAll)).join("");
    els.list.hidden = state.syncing || visible.length === 0;
    els.loading.hidden = !state.syncing;
    els.wrap.setAttribute("aria-busy", String(state.syncing));
    els.empty.hidden = state.syncing || visible.length > 0;

    if (!state.syncing && visible.length === 0) {
      const copy = emptyCopy();
      els.emptyTitle.textContent = copy.title;
      els.emptyBody.textContent = copy.body;
      els.emptyAction.textContent = copy.label;
      els.emptyAction.dataset.emptyAction = copy.action;
      els.emptyAction.hidden = false;
    }

    els.foot.textContent = state.syncing ? "Checking the inbox…" : `Showing ${visible.length} of ${state.invoices.length} invoices`;
    els.status.textContent = state.message || defaultStatus();

    state.fresh.clear();
    state.stamp = "";
  }

  function focusAfterRowChange(number) {
    const row = els.list.querySelector(`[data-row][data-id="${CSS.escape(number)}"]`);
    const next = row ? row.querySelector("button[data-action]") : null;
    if (next) {
      next.focus();
    } else if (!els.empty.hidden) {
      els.emptyAction.focus();
    } else {
      els.status.focus();
    }
  }

  els.list.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-action]");
    if (!btn || state.syncing) return;
    const invoice = state.invoices.find((item) => item.number === btn.dataset.id);
    if (!invoice) return;
    const action = btn.dataset.action;
    if (action === "approve") {
      invoice.status = "approved";
      state.stamp = invoice.number;
      state.message = `Invoice ${invoice.number} from ${invoice.supplier} approved.`;
    } else if (action === "hold") {
      invoice.status = "on-hold";
      state.message = `Invoice ${invoice.number} from ${invoice.supplier} put on hold.`;
    } else if (action === "return") {
      invoice.status = "to-approve";
      state.message = `Invoice ${invoice.number} from ${invoice.supplier} returned to the inbox.`;
    } else if (action === "reopen") {
      invoice.status = "to-approve";
      state.message = `Invoice ${invoice.number} from ${invoice.supplier} reopened for approval.`;
    }
    render();
    focusAfterRowChange(invoice.number);
  });

  els.emptyAction.addEventListener("click", () => {
    if (els.emptyAction.dataset.emptyAction === "clear-search") {
      state.query = "";
      els.search.value = "";
      state.message = "";
      render();
      els.search.focus();
    } else {
      state.filter = "all";
      state.message = "";
      render();
      const all = els.filters.find((btn) => btn.dataset.filter === "all");
      if (all) all.focus();
    }
  });

  els.filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.syncing) return;
      state.filter = btn.dataset.filter;
      state.message = "";
      render();
    });
  });

  els.search.addEventListener("input", () => {
    if (state.syncing) return;
    state.query = els.search.value;
    state.message = "";
    render();
  });

  els.syncBtn.addEventListener("click", () => {
    if (state.syncing) return;
    state.syncing = true;
    state.message = "";
    els.syncBtn.disabled = true;
    els.syncBtn.classList.add("is-loading");
    els.syncLabel.textContent = "Checking inbox…";
    render();
    window.setTimeout(() => {
      state.syncing = false;
      els.syncBtn.disabled = false;
      els.syncBtn.classList.remove("is-loading");
      els.syncLabel.textContent = "Sync inbox";
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      state.message = `Inbox checked at ${hours}:${minutes} — no new invoices. ${state.invoices.length} in the desk.`;
      render();
      els.syncBtn.focus();
    }, 700);
  });

  function clearFieldError(name) {
    fieldErrors[name].hidden = true;
    fieldErrors[name].textContent = "";
    inputs[name].removeAttribute("aria-invalid");
  }

  function clearErrors() {
    Object.keys(inputs).forEach(clearFieldError);
    els.formError.hidden = true;
    els.formError.textContent = "";
  }

  function validate(values) {
    const errors = {};
    if (!values.supplier) errors.supplier = "Enter the supplier name.";
    if (!values.number) {
      errors.number = "Enter the invoice number.";
    } else if (state.invoices.some((invoice) => invoice.number.toUpperCase() === values.number.toUpperCase())) {
      errors.number = `${values.number.toUpperCase()} is already in the desk. Use the number printed on the invoice.`;
    }
    if (!values.amount) {
      errors.amount = "Enter the amount, for example 412.00.";
    } else {
      const amount = parseAmount(values.amount);
      if (amount === null) errors.amount = "Use digits only, for example 412.00.";
      else if (amount <= 0) errors.amount = "Enter an amount above £0.";
    }
    if (!values.due) {
      errors.due = "Pick a due date, for example 2027-01-20.";
    } else if (!isValidDate(values.due)) {
      errors.due = "Use a real date in YYYY-MM-DD form.";
    }
    return errors;
  }

  Object.keys(inputs).forEach((name) => {
    inputs[name].addEventListener("input", () => {
      if (!fieldErrors[name].hidden) clearFieldError(name);
    });
  });

  els.form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (state.saving) return;
    const values = {
      supplier: els.supplier.value.trim(),
      number: els.number.value.trim(),
      amount: els.amount.value.trim(),
      due: els.due.value,
    };
    const errors = validate(values);
    const names = Object.keys(errors);
    els.formSuccess.hidden = true;
    if (names.length) {
      clearErrors();
      names.forEach((name) => {
        fieldErrors[name].textContent = errors[name];
        fieldErrors[name].hidden = false;
        inputs[name].setAttribute("aria-invalid", "true");
      });
      const word = names.length === 1 ? "field" : "fields";
      els.formError.textContent = `Fix ${names.length} ${word} before adding this invoice: ${names.map((name) => fieldNames[name]).join(", ")}.`;
      els.formError.hidden = false;
      inputs[names[0]].focus();
      return;
    }
    clearErrors();
    state.saving = true;
    els.submit.disabled = true;
    els.submit.textContent = "Saving…";
    window.setTimeout(() => {
      const invoice = {
        supplier: values.supplier,
        number: values.number.toUpperCase(),
        category: "Logged in desk",
        amount: parseAmount(values.amount),
        due: values.due,
        status: "to-approve",
      };
      state.invoices.unshift(invoice);
      state.fresh.add(invoice.number);
      state.filter = "all";
      state.query = "";
      els.search.value = "";
      state.message = `Invoice ${invoice.number} from ${invoice.supplier} added to the inbox.`;
      state.saving = false;
      els.form.reset();
      els.submit.disabled = false;
      els.submit.textContent = "Add to inbox";
      render();
      els.formSuccess.textContent = `Added ${invoice.number} from ${invoice.supplier} to the inbox.`;
      els.formSuccess.hidden = false;
      els.formSuccess.focus();
    }, 450);
  });

  els.importSubmit.addEventListener("click", () => {
    const rawLines = els.importText.value.split("\n");
    const errors = [];
    const incoming = [];
    const seen = new Set(state.invoices.map((invoice) => invoice.number.toUpperCase()));
    let nonEmpty = 0;

    rawLines.forEach((raw, index) => {
      const line = raw.trim();
      if (!line) return;
      nonEmpty += 1;
      const lineNo = index + 1;
      const parts = line.split(",").map((part) => part.trim());
      if (parts.length !== 4) {
        errors.push(`Line ${lineNo}: expected four fields: Supplier, Invoice number, Amount, Due date.`);
        return;
      }
      const [supplier, number, amountRaw, due] = parts;
      let bad = false;
      if (!supplier) {
        errors.push(`Line ${lineNo}: enter the supplier name.`);
        bad = true;
      }
      if (!number) {
        errors.push(`Line ${lineNo}: enter the invoice number.`);
        bad = true;
      }
      const key = number.toUpperCase();
      if (number && seen.has(key)) {
        errors.push(`Line ${lineNo}: ${key} is already in the desk. Use the number printed on the invoice.`);
        bad = true;
      }
      const amount = parseAmount(amountRaw);
      if (amount === null || amount <= 0) {
        errors.push(`Line ${lineNo}: “${amountRaw || "blank"}” is not an amount. Use digits, for example 184.50.`);
        bad = true;
      }
      if (!isValidDate(due)) {
        errors.push(`Line ${lineNo}: “${due || "blank"}” is not a date. Use YYYY-MM-DD, for example 2027-01-20.`);
        bad = true;
      }
      if (bad) return;
      seen.add(key);
      incoming.push({ supplier, number: key, category: "Imported list", amount, due, status: "to-approve" });
    });

    if (nonEmpty === 0) {
      errors.push("Add at least one invoice line: Supplier, Invoice number, Amount, Due date.");
    }

    if (errors.length) {
      els.importError.textContent = errors.join(" ");
      els.importError.hidden = false;
    } else {
      els.importError.hidden = true;
      els.importError.textContent = "";
    }

    if (incoming.length) {
      state.invoices.unshift(...incoming);
      incoming.forEach((invoice) => state.fresh.add(invoice.number));
      state.filter = "all";
      state.query = "";
      els.search.value = "";
      state.message = `Imported ${plural(incoming.length, "invoice")} from the supplier list.`;
      render();
      els.importSuccess.textContent = `Imported ${plural(incoming.length, "invoice")} from the supplier list.`;
      els.importSuccess.hidden = errors.length > 0;
      if (errors.length) els.importError.focus();
    } else {
      els.importSuccess.hidden = true;
      if (errors.length) {
        state.message = "";
        render();
        els.importError.focus();
      }
    }
  });

  render();
})();
