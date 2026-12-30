// Examples Gallery — page-specific link, copy, image and filter evidence for verify.mjs.
// Runs in Chromium at 360x800 after the static measurements and screenshot.

const EXPECTED_DEMOS = {
  potluck: { href: "../potluck/", name: "Paper Spoon", type: "website", filter: "website", label: "Show website (1)" },
  settle: { href: "../settle/", name: "Settle", type: "web app", filter: "web-app", label: "Show web app (1)" },
  updraft: { href: "../updraft/", name: "Updraft", type: "desktop app", filter: "desktop-app", label: "Show desktop app (1)" },
  wren: { href: "../wren/", name: "Wren", type: "mobile app", filter: "mobile-app", label: "Show mobile app (1)" },
};

const ALLOWED_HREFS = [
  "#top",
  "#main",
  "#examples",
  "../../before/",
  "https://github.com/Nom-nom-hub/design-kit",
  ...Object.values(EXPECTED_DEMOS).map((d) => d.href),
];

const EXPECTED_IMAGES = {
  potluck: { src: "previews/paper-spoon-1440.png", width: 1440, height: 900 },
  settle: { src: "previews/settle-1440.png", width: 1440, height: 900 },
  updraft: { src: "previews/updraft-1440.png", width: 1440, height: 900 },
  wren: { src: "previews/wren-390.png", width: 390, height: 844 },
};

const EXPECTED_CHECKS = [
  "5.71:1 lowest · 0 of 73 text nodes fail",
  "0 of 19 fail · smallest 57×44",
  "PASS · 0 slop findings",
  "5.11:1 lowest · 0 of 69 text nodes fail",
  "0 of 24 fail · smallest 59×44",
  "PASS · 0 slop findings",
  "5.55:1 lowest · 0 fail at 360 and 1440",
  "0 of 29 fail · smallest 44×44",
  "PASS · 0 slop findings",
  "5.71:1 lowest · 0 of 27 text nodes fail",
  "0 of 8 fail · smallest 111×44",
  "PASS · 0 slop findings",
];

export async function checkInteractions(page) {
  const wait = (ms) => page.waitForTimeout(ms);
  const results = {};

  const readState = () =>
    page.evaluate(() => {
      const plateEls = Array.from(document.querySelectorAll("[data-plate]"));
      const visible = plateEls.filter((p) => !p.hidden);
      const hiddenAllNone = plateEls
        .filter((p) => p.hidden)
        .every((p) => getComputedStyle(p).display === "none");
      return {
        visiblePlates: visible.map((p) => p.dataset.plate),
        hiddenPlates: plateEls.filter((p) => p.hidden).map((p) => p.dataset.plate),
        hiddenAllNone,
        pressed: Array.from(document.querySelectorAll("[data-filter]"))
          .filter((b) => b.getAttribute("aria-pressed") === "true")
          .map((b) => b.dataset.filter),
        status: document.getElementById("filter-status").textContent.trim(),
        statusRole: document.getElementById("filter-status").getAttribute("role"),
        statusLive: document.getElementById("filter-status").getAttribute("aria-live"),
        runningAnimations: document.getAnimations().length,
      };
    });

  // ---- 1. Link audit: plain relative demo links, before page, repo URL, no dead or github.io hrefs
  const audit = await page.evaluate((allowed) => {
    const anchors = Array.from(document.querySelectorAll("a")).map((a) => {
      const rect = a.getBoundingClientRect();
      return {
        href: a.getAttribute("href") || "",
        text: (a.innerText || "").trim().replace(/\s+/g, " ").slice(0, 90),
        demo: a.dataset.demo || null,
        target: a.getAttribute("target") || "",
        rel: a.getAttribute("rel") || "",
        width: Math.round(rect.width),
        height: Math.round(rect.height),
      };
    });
    const plates = Array.from(document.querySelectorAll("[data-plate]")).map((p) => {
      const img = p.querySelector("img");
      const link = p.querySelector("[data-demo]");
      const name = p.querySelector(".plate__name");
      return {
        key: p.dataset.plate,
        type: p.dataset.type,
        name: name ? name.textContent.trim() : "",
        linkText: link ? link.innerText.trim().replace(/\s+/g, " ") : "",
        linkHref: link ? link.getAttribute("href") : "",
        imgSrc: img ? img.getAttribute("src") : "",
        imgAlt: img ? img.getAttribute("alt") || "" : "",
        imgW: img ? img.naturalWidth : 0,
        imgH: img ? img.naturalHeight : 0,
        imgComplete: img ? img.complete : false,
      };
    });
    const resources = performance.getEntriesByType("resource").map((e) => e.name);
    const externalCssUrls = [];
    for (const sheet of Array.from(document.styleSheets)) {
      let rules = [];
      try {
        rules = Array.from(sheet.cssRules).map((r) => r.cssText);
      } catch (error) {
        rules = [];
      }
      for (const text of rules) {
        const urls = text.match(/url\(\s*["']?((?:https?:)?\/\/[^)"']+)/gi) || [];
        externalCssUrls.push(...urls);
        if (/@import/i.test(text)) externalCssUrls.push(text.slice(0, 80));
      }
    }
    const html = document.documentElement.outerHTML;
    return {
      anchors,
      plates,
      unexpected: anchors.filter((a) => !allowed.includes(a.href)).map((a) => a.href || "(empty)"),
      leadingSlash: anchors.filter((a) => a.href.startsWith("/")).map((a) => a.href),
      githubIoHrefs: anchors.filter((a) => /github\.io/i.test(a.href)).map((a) => a.href),
      githubIoInMarkup: (html.match(/github\.io/gi) || []).length,
      emptyOrHash: anchors.filter((a) => !a.href || a.href === "#" || /^javascript:/i.test(a.href)).map((a) => a.text),
      missingAnchorTargets: anchors
        .filter((a) => a.href.startsWith("#") && a.href.length > 1 && !document.getElementById(a.href.slice(1)))
        .map((a) => a.href),
      beforeLinks: anchors.filter((a) => a.href === "../../before/").map((a) => a.text),
      repoLinks: anchors
        .filter((a) => a.href === "https://github.com/Nom-nom-hub/design-kit")
        .map((a) => ({ text: a.text, target: a.target, rel: a.rel, relOk: a.target === "_blank" && /noopener/.test(a.rel) })),
      externalResources: resources.filter((u) => /^https?:/i.test(u)),
      domRefs: Array.from(document.querySelectorAll('link[rel="stylesheet"][href], script[src], img[src]')).map(
        (el) => el.getAttribute("href") || el.getAttribute("src") || ""
      ),
      externalCssUrls,
    };
  }, ALLOWED_HREFS);

  const demoLinksPass = Object.entries(EXPECTED_DEMOS).every(([key, want]) => {
    const anchor = audit.anchors.find((a) => a.demo === key);
    return Boolean(anchor) && anchor.href === want.href && anchor.text.includes(`Open ${want.name} demo`) && !/^[a-z]+:|^\/\//i.test(anchor.href);
  });
  const beforePass = audit.beforeLinks.length === 3 && audit.beforeLinks.some((t) => /Open the before page/.test(t));
  const repoPass = audit.repoLinks.length === 2 && audit.repoLinks.every((l) => l.relOk);
  const orderPass =
    audit.plates.map((p) => p.key).join(",") === "potluck,settle,updraft,wren";
  const typePass = Object.entries(EXPECTED_DEMOS).every(([key, want]) => {
    const plate = audit.plates.find((p) => p.key === key);
    return Boolean(plate) && plate.type === want.filter && plate.linkHref === want.href && plate.linkText.startsWith(`Open ${want.name} demo`);
  });

  results.linkAudit = {
    pass:
      audit.unexpected.length === 0 &&
      audit.leadingSlash.length === 0 &&
      audit.githubIoHrefs.length === 0 &&
      audit.githubIoInMarkup === 0 &&
      audit.emptyOrHash.length === 0 &&
      audit.missingAnchorTargets.length === 0 &&
      demoLinksPass &&
      beforePass &&
      repoPass &&
      orderPass &&
      typePass,
    totalLinks: audit.anchors.length,
    unexpected: audit.unexpected,
    leadingSlash: audit.leadingSlash,
    githubIoHrefs: audit.githubIoHrefs,
    githubIoInMarkup: audit.githubIoInMarkup,
    emptyOrHash: audit.emptyOrHash,
    missingAnchorTargets: audit.missingAnchorTargets,
    demoLinks: audit.anchors.filter((a) => a.demo).map((a) => ({ key: a.demo, href: a.href, text: a.text })),
    beforeLinks: audit.beforeLinks,
    repoLinks: audit.repoLinks,
    demoLinksPass,
    beforePass,
    repoPass,
    orderPass,
    typePass,
  };

  // ---- 2. Previews: four local Chromium screenshots at the expected dimensions with real alt text
  const imageChecks = Object.entries(EXPECTED_IMAGES).map(([key, want]) => {
    const plate = audit.plates.find((p) => p.key === key);
    return {
      key,
      src: plate ? plate.imgSrc : "",
      natural: plate ? `${plate.imgW}x${plate.imgH}` : "missing",
      altLength: plate ? plate.imgAlt.length : 0,
      pass:
        Boolean(plate) &&
        plate.imgSrc === want.src &&
        plate.imgComplete &&
        plate.imgW === want.width &&
        plate.imgH === want.height &&
        plate.imgAlt.length >= 40,
    };
  });
  results.imageAudit = {
    pass: imageChecks.length === 4 && imageChecks.every((c) => c.pass),
    images: imageChecks,
  };

  // ---- 3. Runtime resources stay local (no network requests)
  const externalDomRefs = audit.domRefs.filter((u) => /^(https?:)?\/\//i.test(u));
  results.resourceAudit = {
    pass:
      audit.externalResources.length === 0 &&
      externalDomRefs.length === 0 &&
      audit.externalCssUrls.length === 0 &&
      audit.domRefs.length === 7,
    externalResources: audit.externalResources,
    externalDomRefs,
    externalCssUrls: audit.externalCssUrls,
    localRefs: audit.domRefs,
  };

  // ---- 4. Copy strings: labels, names, types and real measured numbers
  const copy = await page.evaluate(() => ({
    h1: document.querySelector("h1").textContent.trim(),
    filterLabels: Array.from(document.querySelectorAll("[data-filter]")).map((b) => b.innerText.trim().replace(/\s+/g, " ")),
    filterPressed: Array.from(document.querySelectorAll("[data-filter]")).map((b) => b.getAttribute("aria-pressed")),
    plateNames: Array.from(document.querySelectorAll(".plate__name")).map((e) => e.textContent.trim()),
    plateLines: Array.from(document.querySelectorAll(".plate__line")).map((e) => e.textContent.trim()),
    tags: Array.from(document.querySelectorAll(".tag")).map((e) => e.textContent.trim()),
    viewports: Array.from(document.querySelectorAll(".plate__viewport")).map((e) => e.textContent.trim()),
    checks: Array.from(document.querySelectorAll(".checks dd")).map((e) => e.textContent.trim()),
    barLabels: Array.from(document.querySelectorAll(".ink-strip")).map((e) => e.getAttribute("aria-label") || ""),
    beforeHref: Array.from(document.querySelectorAll(".before a")).map((a) => a.getAttribute("href")),
    beforeVerdict: Array.from(document.querySelectorAll(".verdict p")).map((e) => e.textContent.trim()),
  }));

  const copyPass =
    copy.h1 === "Four working examples on one proof sheet." &&
    copy.filterLabels.map((label) => label.toLowerCase()).join("|") ===
      "show all (4)|show website (1)|show web app (1)|show desktop app (1)|show mobile app (1)" &&
    copy.filterPressed.join("|") === "true|false|false|false|false" &&
    copy.plateNames.join("|") === "Paper Spoon|Settle|Updraft|Wren" &&
    copy.tags.join("|") === "Website|Web app|Desktop app|Mobile app" &&
    copy.viewports.join("|") === "Preview 1440×900|Preview 1440×900|Preview 1440×900|Preview 390×844" &&
    copy.checks.join("|") === EXPECTED_CHECKS.join("|") &&
    copy.plateLines.every((line) => line.length >= 60) &&
    copy.barLabels.length === 4 &&
    copy.barLabels.every((label) => /color bar: [^,]+, [^,]+, [^,]+, [^,]+, [^,]+$/.test(label)) &&
    copy.beforeHref.join("|") === "../../before/" &&
    copy.beforeVerdict.join("|") ===
      "FAIL|19 critical · 3 high findings|12 of 12 S-01–S-12 rules hit|Contrast 1:1 · 27 of 63 text nodes fail";

  results.copyStrings = {
    pass: copyPass,
    h1: copy.h1,
    filterLabels: copy.filterLabels.map((label) => label.toLowerCase()),
    plateNames: copy.plateNames,
    tags: copy.tags,
    viewports: copy.viewports,
    checks: copy.checks,
    barLabels: copy.barLabels,
    beforeHref: copy.beforeHref,
    beforeVerdict: copy.beforeVerdict,
  };

  // ---- 5. Filter buttons: one row, pressed state, visible plates, status line
  const initial = await readState();
  const initialPass =
    initial.visiblePlates.join(",") === "potluck,settle,updraft,wren" &&
    initial.pressed.join(",") === "all" &&
    initial.status === "Showing 4 of 4 examples." &&
    initial.statusRole === "status" &&
    initial.statusLive === "polite";

  const filterCases = [];
  for (const [key, want] of Object.entries(EXPECTED_DEMOS)) {
    await page.click(`[data-filter="${want.filter}"]`);
    await wait(260);
    const state = await readState();
    const statusWant = `Showing 1 of 4 examples: ${want.name}, ${want.type}.`;
    filterCases.push({
      filter: want.filter,
      plate: want.name,
      pass:
        state.visiblePlates.join(",") === key &&
        state.pressed.join(",") === want.filter &&
        state.hiddenAllNone &&
        state.hiddenPlates.length === 3 &&
        state.status === statusWant &&
        state.runningAnimations === 0,
      visiblePlates: state.visiblePlates,
      pressed: state.pressed,
      status: state.status,
      hiddenAllNone: state.hiddenAllNone,
    });
  }

  await page.click('[data-filter="all"]');
  await wait(260);
  const reset = await readState();
  const resetPass =
    reset.visiblePlates.join(",") === "potluck,settle,updraft,wren" &&
    reset.pressed.join(",") === "all" &&
    reset.status === "Showing 4 of 4 examples.";

  results.filters = {
    pass: initialPass && filterCases.every((c) => c.pass) && resetPass,
    initial: {
      visiblePlates: initial.visiblePlates,
      pressed: initial.pressed,
      status: initial.status,
      statusRole: initial.statusRole,
      statusLive: initial.statusLive,
    },
    cases: filterCases,
    reset: { visiblePlates: reset.visiblePlates, pressed: reset.pressed, status: reset.status },
  };

  // ---- 6. Keyboard activation of a filter
  await page.focus('[data-filter="desktop-app"]');
  await page.keyboard.press("Enter");
  await wait(260);
  const keyboard = await readState();
  await page.click('[data-filter="all"]');
  await wait(260);
  const keyboardPass =
    keyboard.visiblePlates.join(",") === "updraft" &&
    keyboard.pressed.join(",") === "desktop-app" &&
    keyboard.status === "Showing 1 of 4 examples: Updraft, desktop app.";
  results.keyboardFilter = {
    pass: keyboardPass,
    visiblePlates: keyboard.visiblePlates,
    pressed: keyboard.pressed,
    status: keyboard.status,
  };

  // ---- 7. Reduced motion: filters still work with zero running animations and no transitions
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.click('[data-filter="mobile-app"]');
  await wait(260);
  const reduced = await page.evaluate(() => {
    const moving = Array.from(document.querySelectorAll("body *")).filter((el) => {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") return false;
      const transition = cs.transitionDuration.split(",").some((d) => parseFloat(d) > 0);
      const animation = cs.animationName && cs.animationName !== "none";
      return transition || animation;
    });
    return {
      visible: Array.from(document.querySelectorAll("[data-plate]"))
        .filter((p) => !p.hidden)
        .map((p) => p.dataset.plate),
      running: document.getAnimations().length,
      movingElements: moving.length,
    };
  });
  await page.click('[data-filter="all"]');
  await wait(260);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  results.reducedMotionFilter = {
    pass: reduced.visible.join(",") === "wren" && reduced.running === 0 && reduced.movingElements === 0,
    visiblePlates: reduced.visible,
    runningAnimations: reduced.running,
    elementsWithMotion: reduced.movingElements,
  };

  return results;
}
