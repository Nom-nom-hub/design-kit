/* Paper Spoon demo box: adds cards to a local list of up to 3 items.
 * No network, no storage. The empty, error, success and disabled states are real.
 */
(function () {
  "use strict";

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
    metaEl.textContent = "Added just now · Not sorted yet";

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
