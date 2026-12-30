// Gallery filter: show plates by app type and keep the pressed state and
// status line in step. No network, no storage, no external state.

(() => {
  const buttons = Array.from(document.querySelectorAll("[data-filter]"));
  const plates = Array.from(document.querySelectorAll("[data-plate]"));
  const status = document.getElementById("filter-status");
  const typeLabels = {
    website: "website",
    "web-app": "web app",
    "desktop-app": "desktop app",
    "mobile-app": "mobile app",
  };

  const applyFilter = (filter) => {
    let shown = 0;
    let shownName = "";

    for (const plate of plates) {
      const match = filter === "all" || plate.dataset.type === filter;
      plate.hidden = !match;
      if (match) {
        shown += 1;
        const name = plate.querySelector(".plate__name");
        shownName = name ? name.textContent.trim() : "";
      }
    }

    for (const button of buttons) {
      button.setAttribute("aria-pressed", button.dataset.filter === filter ? "true" : "false");
    }

    if (filter === "all") {
      status.textContent = `Showing ${shown} of ${plates.length} examples.`;
    } else {
      status.textContent = `Showing ${shown} of ${plates.length} examples: ${shownName}, ${typeLabels[filter]}.`;
    }
  };

  for (const button of buttons) {
    button.addEventListener("click", () => applyFilter(button.dataset.filter));
  }
})();
