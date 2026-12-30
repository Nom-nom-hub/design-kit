/* Paper Spoon demo: the fix-a-word tap, the cook-mode phone and the box list.
 * No network, no storage. Empty, error, success and disabled states are real.
 */
(function () {
  "use strict";

  /* Fix-a-word tap: "1 tbs" in the typed copy becomes "1 tbsp" and back. */
  var fixChip = document.getElementById("fix-chip");
  var typedCard = document.getElementById("typed-card");
  var typedAmount = document.getElementById("typed-amount");
  var fixStatus = document.getElementById("fix-status");
  var fixText = document.getElementById("fix-chip-text");

  if (fixChip && typedCard && typedAmount && fixStatus && fixText) {
    fixChip.addEventListener("click", function () {
      var fixed = fixChip.getAttribute("aria-pressed") === "true";
      var next = !fixed;
      fixChip.setAttribute("aria-pressed", next ? "true" : "false");
      typedAmount.textContent = next ? "1 tbsp" : "1 tbs";
      typedCard.classList.toggle("is-fixed", next);
      fixStatus.classList.toggle("is-fixed", next);
      fixStatus.textContent = next ? "Fixed" : "1 word to check";
      fixText.textContent = next
        ? "Fixed to \u201C1 tbsp\u201D. Tap to undo."
        : "Tap to fix \u201C1 tbs\u201D \u2192 \u201C1 tbsp\u201D";
    });
  }

  /* Cook mode: tap a step to mark it done; the progress text and bar follow. */
  var steps = Array.prototype.slice.call(document.querySelectorAll(".cook-step"));
  var progress = document.getElementById("cook-progress");
  var bar = document.getElementById("cook-bar");

  if (steps.length && progress && bar) {
    var updateCook = function () {
      var done = steps.filter(function (step) {
        return step.getAttribute("aria-pressed") === "true";
      }).length;
      progress.textContent = done + " of " + steps.length + " steps done";
      bar.style.width = Math.round((done / steps.length) * 100) + "%";
    };

    steps.forEach(function (step) {
      step.addEventListener("click", function () {
        var on = step.getAttribute("aria-pressed") === "true";
        step.setAttribute("aria-pressed", on ? "false" : "true");
        updateCook();
      });
    });

    updateCook();
  }

  /* The box: adds cards to a local list of up to 3 items. */
  var MAX_CARDS = 3;
  var form = document.getElementById("recipe-form");
  if (!form) {
    return;
  }

  var input = document.getElementById("recipe-link");
  var submit = document.getElementById("recipe-submit");
  var error = document.getElementById("recipe-error");
  var success = document.getElementById("recipe-success");
  var empty = document.getElementById("box-empty");
  var list = document.getElementById("box-list");
  var count = 0;

  function setError(message) {
    error.textContent = message;
    error.hidden = false;
    input.setAttribute("aria-invalid", "true");
    success.hidden = true;
  }

  function clearError() {
    error.textContent = "";
    error.hidden = true;
    input.removeAttribute("aria-invalid");
  }

  function looksLikeLink(value) {
    return /^https?:\/\/[^\s.]+\.[^\s]+/i.test(value);
  }

  function titleFor(value) {
    if (looksLikeLink(value)) {
      var host = value.replace(/^https?:\/\//i, "").split("/")[0];
      return "Link from " + host;
    }
    return value;
  }

  function addCard(title) {
    var item = document.createElement("li");
    item.className = "box__item";

    var titleEl = document.createElement("p");
    titleEl.className = "box__item-title";
    titleEl.textContent = title;

    var metaEl = document.createElement("p");
    metaEl.className = "box__item-meta";
    metaEl.textContent = "Added just now \u00B7 Not sorted yet";

    item.appendChild(titleEl);
    item.appendChild(metaEl);
    list.appendChild(item);

    count += 1;
    list.hidden = false;
    empty.hidden = true;

    success.textContent = "Saved to your box: " + title + ".";
    if (count >= MAX_CARDS) {
      submit.disabled = true;
      success.textContent += " The demo box holds 3 cards, so adding is off until you reload.";
    }
    success.hidden = false;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (submit.disabled) {
      return;
    }

    var value = input.value.trim();
    success.hidden = true;

    if (!value) {
      setError("Nothing to add yet. Paste a recipe link or type a dish name.");
      input.focus();
      return;
    }

    if (!looksLikeLink(value) && value.length < 3) {
      setError("That is too short to be a link or a dish name. Check it and try again.");
      input.focus();
      return;
    }

    clearError();
    addCard(titleFor(value));
    input.value = "";
    input.focus();
  });

  input.addEventListener("input", function () {
    if (!error.hidden) {
      clearError();
    }
  });
})();
