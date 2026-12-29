#!/usr/bin/env node
// Design Kit demo: real Chromium measurements for a static page.
//
// Usage (run from examples/potluck):
//   node verify.mjs --page before/index.html --label before \
//     --out before/measurements.json \
//     --shot-360 before/screenshots/before-360.png \
//     --shot-1440 before/screenshots/before-1440.png
//
// Setup: npm install && npx playwright install chromium
//
// At 360x800 and 1440x800 (DPR 1) it measures:
//   - horizontal overflow (scrollWidth vs viewport)
//   - text and placeholder contrast (WCAG 2.1; gradients use the worst stop)
//   - tap target sizes (44x44 minimum)
//   - 200% zoom at 1440 (sideways scroll, clipped text, offscreen text)
//   - console errors, page errors, failed requests
//   - font families in use
//   - slop signals, family 1 (gradients, backdrop blur, gradient text, pill badges,
//     emoji, 3-item rows, big numbers, filler phrases, default palette colors)
//   - slop signals, family 2 (S-13 cream+rust palette, S-14 editorial serif hero,
//     S-15/S-16 visual mix and product UI, S-17 numbered 3-step proof, S-18 two price cards)
//   - motion (keyframes, animated elements, reduced-motion pass)
//   - heading outline, landmarks, unnamed controls
//   - empty, error, success and disabled states when a #recipe-form exists
//   - product demo interactions when #fix-chip / .cook-step exist

import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

function parseArgs(argv) {
  const out = {};
  for (let i = 2; i < argv.length; i++) {
    const key = argv[i];
    if (key.startsWith("--")) {
      out[key.slice(2)] = argv[i + 1];
      i++;
    }
  }
  return out;
}

const args = parseArgs(process.argv);
if (!args.page) {
  console.error("Usage: node verify.mjs --page <html> --out <json> --shot-360 <png> --shot-1440 <png> [--label name]");
  process.exit(2);
}

const label = args.label || args.page;
const outPath = args.out ? resolve(args.out) : null;
const shots = {
  360: args["shot-360"] ? resolve(args["shot-360"]) : null,
  1440: args["shot-1440"] ? resolve(args["shot-1440"]) : null,
};
const url = pathToFileURL(resolve(args.page)).href;

// This function runs inside the page. Keep it self-contained.
function measureInPage() {
  const emojiRe = /\p{Extended_Pictographic}/u;
  // ©, ® and ™ are Extended_Pictographic but are not emoji in a heading.
  const stripLegal = (s) => s.replace(/[\u00A9\u00AE\u2122]/g, "");

  const visible = (el) => {
    if (!el) return false;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };

  const describe = (el) => {
    if (!el || el.nodeType !== 1) return "";
    let s = el.tagName.toLowerCase();
    if (el.id) s += "#" + el.id;
    if (el.classList && el.classList.length) s += "." + Array.from(el.classList).slice(0, 2).join(".");
    return s;
  };

  const parseColor = (s) => {
    if (!s) return null;
    let m = s.match(/^rgba?\(([^)]+)\)$/);
    if (m) {
      const p = m[1].split(/[,\s/]+/).filter(Boolean).map(Number);
      if (p.length < 3 || p.slice(0, 3).some(Number.isNaN)) return null;
      return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
    }
    m = s.match(/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+))?\)$/);
    if (m) {
      return {
        r: Number(m[1]) * 255,
        g: Number(m[2]) * 255,
        b: Number(m[3]) * 255,
        a: m[4] !== undefined ? Number(m[4]) : 1,
      };
    }
    if (s === "transparent") return { r: 0, g: 0, b: 0, a: 0 };
    return null;
  };

  const parseStops = (image) => {
    const stops = [];
    const re = /rgba?\([^)]*\)|color\(srgb[^)]*\)/g;
    let m;
    while ((m = re.exec(image))) {
      const c = parseColor(m[0]);
      if (c) stops.push(c);
    }
    return stops;
  };

  const over = (fg, bg) => ({
    r: fg.r * fg.a + bg.r * (1 - fg.a),
    g: fg.g * fg.a + bg.g * (1 - fg.a),
    b: fg.b * fg.a + bg.b * (1 - fg.a),
    a: 1,
  });

  const channel = (v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  const luminance = (c) => 0.2126 * channel(c.r) + 0.7152 * channel(c.g) + 0.0722 * channel(c.b);
  const contrast = (a, b) => {
    const la = luminance(a);
    const lb = luminance(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  };
  const hex = (c) =>
    "#" +
    [c.r, c.g, c.b]
      .map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase();
  const round2 = (n) => Math.round(n * 100) / 100;

  // Candidate background colors for an element: paint ancestor layers from the
  // white page inward. Translucent layers and gradients branch over their stops.
  const backgrounds = (el) => {
    const layers = [];
    let node = el;
    while (node && node.nodeType === 1) {
      const cs = getComputedStyle(node);
      let opaque = false;

      const image = cs.backgroundImage;
      if (image && image !== "none" && /gradient\(/.test(image)) {
        const stops = parseStops(image);
        if (stops.length) {
          layers.push({ type: "gradient", stops });
          if (stops.every((s) => s.a >= 0.999)) opaque = true;
        }
      }

      const bg = parseColor(cs.backgroundColor);
      if (bg && bg.a > 0) {
        layers.push({ type: "solid", color: bg });
        if (bg.a >= 0.999) opaque = true;
      }

      if (opaque) break;
      node = node.parentElement;
    }

    // Layers were collected inner -> outer. Paint outer -> inner (background
    // color first, then image on top of it, which is how one element paints).
    let states = [{ r: 255, g: 255, b: 255, a: 1 }];
    for (let i = layers.length - 1; i >= 0; i--) {
      const layer = layers[i];
      if (layer.type === "solid") {
        states = states.map((s) => over(layer.color, s));
      } else {
        const next = [];
        for (const s of states) for (const stop of layer.stops) next.push(over(stop, s));
        states = next.slice(0, 16);
      }
    }
    return states;
  };

  const worstContrast = (fg, bgs) => {
    let worst = Infinity;
    let worstBg = bgs[0];
    for (const bg of bgs) {
      const front = fg.a < 0.999 ? over(fg, bg) : fg;
      const r = contrast(front, bg);
      if (r < worst) {
        worst = r;
        worstBg = bg;
      }
    }
    const front = fg.a < 0.999 ? over(fg, worstBg) : fg;
    return { ratio: worst, fgHex: hex(front), bgHex: hex(worstBg) };
  };

  // 1. Horizontal overflow
  const de = document.documentElement;
  const scroll = {
    innerWidth: window.innerWidth,
    clientWidth: de.clientWidth,
    scrollWidth: de.scrollWidth,
    bodyScrollWidth: document.body.scrollWidth,
    hasHorizontalScroll: de.scrollWidth > window.innerWidth + 1 || document.body.scrollWidth > window.innerWidth + 1,
  };

  // 2. Tap targets
  const tapSelector = 'a[href], button, input:not([type="hidden"]), select, textarea, summary, [role="button"]';
  const tapNodes = Array.from(document.querySelectorAll(tapSelector)).filter(visible);
  const tapFailures = [];
  let minTap = null;
  for (const el of tapNodes) {
    const r = el.getBoundingClientRect();
    const item = {
      selector: describe(el),
      text: (el.innerText || el.value || el.getAttribute("placeholder") || el.getAttribute("aria-label") || "")
        .trim()
        .replace(/\s+/g, " ")
        .slice(0, 44),
      width: Math.round(r.width * 10) / 10,
      height: Math.round(r.height * 10) / 10,
    };
    if (!minTap || item.height < minTap.height || (item.height === minTap.height && item.width < minTap.width)) {
      minTap = { width: item.width, height: item.height, selector: item.selector };
    }
    if (r.width < 43.99 || r.height < 43.99) tapFailures.push(item);
  }

  // 3. Text and placeholder contrast
  const textFailures = [];
  let textChecked = 0;
  let placeholdersChecked = 0;
  let minRatio = null;
  let minBodyRatio = null;

  const record = (info, required, kind) => {
    if (kind === "placeholder") placeholdersChecked += 1;
    else textChecked += 1;
    if (!minRatio || info.ratio < minRatio.ratio) minRatio = { ...info };
    if (required === 4.5 && (!minBodyRatio || info.ratio < minBodyRatio.ratio)) minBodyRatio = { ...info };
    if (info.ratio + 0.005 < required) textFailures.push(info);
  };

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      if (["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "TITLE", "OPTION"].includes(parent.tagName)) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  while (walker.nextNode()) {
    const node = walker.currentNode;
    const el = node.parentElement;
    if (!visible(el)) continue;
    const cs = getComputedStyle(el);
    const fg = parseColor(cs.color);
    if (!fg) continue;
    const w = worstContrast(fg, backgrounds(el));
    const fontSize = parseFloat(cs.fontSize);
    const fontWeight = parseInt(cs.fontWeight, 10) || 400;
    const isLarge = fontSize >= 24 || (fontSize >= 18.66 && fontWeight >= 700);
    const required = isLarge ? 3 : 4.5;
    record(
      {
        source: "text",
        text: node.nodeValue.trim().replace(/\s+/g, " ").slice(0, 64),
        selector: describe(el),
        ratio: round2(w.ratio),
        required,
        fontSize: round2(fontSize),
        fontWeight,
        fg: w.fgHex,
        bg: w.bgHex,
      },
      required,
      "text"
    );
  }

  for (const el of Array.from(document.querySelectorAll("input[placeholder], textarea[placeholder]"))) {
    if (!visible(el)) continue;
    const cs = getComputedStyle(el, "::placeholder");
    const fg = parseColor(cs.color);
    if (!fg) continue;
    const op = parseFloat(cs.opacity);
    const alpha = fg.a * (Number.isNaN(op) ? 1 : op);
    const w = worstContrast({ ...fg, a: alpha }, backgrounds(el));
    record(
      {
        source: "placeholder",
        text: el.getAttribute("placeholder").slice(0, 64),
        selector: describe(el),
        ratio: round2(w.ratio),
        required: 4.5,
        fontSize: round2(parseFloat(getComputedStyle(el).fontSize)),
        fontWeight: parseInt(getComputedStyle(el).fontWeight, 10) || 400,
        fg: w.fgHex,
        bg: w.bgHex,
      },
      4.5,
      "placeholder"
    );
  }

  // 4. Fonts in use
  const familyOf = (cs) => (cs.fontFamily.split(",")[0] || "").trim().replace(/^["']|["']$/g, "");
  const fontCounts = {};
  for (const el of Array.from(document.querySelectorAll("body *")).filter(visible)) {
    const ownText = Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.nodeValue.trim());
    if (!ownText) continue;
    const fam = familyOf(getComputedStyle(el));
    fontCounts[fam] = (fontCounts[fam] || 0) + 1;
  }
  const fonts = {
    bodyFamily: familyOf(getComputedStyle(document.body)),
    headingFamilies: Array.from(
      new Set(Array.from(document.querySelectorAll("h1, h2, h3")).filter(visible).map((h) => familyOf(getComputedStyle(h))))
    ),
    countsByPrimaryFamily: fontCounts,
    loadedFaces: Array.from(document.fonts)
      .filter((f) => f.status === "loaded")
      .map((f) => `${f.family.replace(/["']/g, "")} ${f.weight}`),
  };

  // 5. Slop signals
  const palette = ["#6366f1", "#8b5cf6", "#4f46e5", "#0f172a", "#64748b", "#e2e8f0", "#94a3b8", "#f8fafc", "#667eea", "#764ba2", "#2563eb"];
  const paletteHits = new Set();
  const noteColor = (c) => {
    if (c && c.a >= 0.999) {
      const h = hex(c).toLowerCase();
      if (palette.includes(h)) paletteHits.add(h);
    }
  };

  const gradients = [];
  const backdropBlur = [];
  const gradientText = [];
  const pills = [];
  const bigNumbers = [];
  const emojiLeaves = [];
  const allElements = Array.from(document.querySelectorAll("body *"));

  for (const el of allElements) {
    if (!visible(el)) continue;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();

    noteColor(parseColor(cs.color));
    noteColor(parseColor(cs.backgroundColor));
    if (parseFloat(cs.borderTopWidth) > 0) noteColor(parseColor(cs.borderTopColor));
    if (parseFloat(cs.borderBottomWidth) > 0) noteColor(parseColor(cs.borderBottomColor));

    if (cs.backgroundImage && cs.backgroundImage !== "none" && /gradient\(/.test(cs.backgroundImage)) {
      for (const stop of parseStops(cs.backgroundImage)) noteColor(stop);
      gradients.push({
        selector: describe(el),
        area: Math.round(r.width * r.height),
        text: (el.innerText || "").trim().replace(/\s+/g, " ").slice(0, 44),
        image: cs.backgroundImage.slice(0, 110),
      });
    }

    const bf = cs.backdropFilter || cs.webkitBackdropFilter;
    if (bf && bf !== "none") {
      backdropBlur.push({ selector: describe(el), filter: bf, background: cs.backgroundColor });
    }

    const clip = cs.backgroundClip || cs.webkitBackgroundClip || "";
    if (/text/.test(clip) && /gradient\(/.test(cs.backgroundImage)) {
      gradientText.push({ selector: describe(el), text: el.textContent.trim().slice(0, 32) });
    }

    const text = (el.innerText || "").trim();
    const radii = [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomLeftRadius, cs.borderBottomRightRadius].map((v) => parseFloat(v) || 0);
    const maxRadius = Math.max(...radii);
    if (maxRadius >= 12 && maxRadius >= Math.min(r.width, r.height) / 2 - 0.5 && r.height <= 80 && r.width >= 28 && r.width >= r.height * 1.6 && text && text.length <= 80) {
      pills.push({ selector: describe(el), text: text.replace(/\s+/g, " ").slice(0, 44), width: Math.round(r.width), height: Math.round(r.height), radius: cs.borderTopLeftRadius });
    }

    const ownText = Array.from(el.childNodes)
      .filter((n) => n.nodeType === 3)
      .map((n) => n.nodeValue)
      .join("")
      .trim();
    if (ownText) {
      if (emojiRe.test(stripLegal(ownText))) {
        emojiLeaves.push({ selector: describe(el), text: ownText.replace(/\s+/g, " ").slice(0, 50) });
      }
      if (ownText.length <= 12 && parseFloat(cs.fontSize) >= 28 && /^\s*\$?\d[\d,.]*\s*(?:\+|\/5|%|K\+?|k\+?)?\s*$/.test(ownText)) {
        bigNumbers.push({ selector: describe(el), text: ownText, fontSize: round2(parseFloat(cs.fontSize)) });
      }
    }
  }

  // 3-item rows: a container with exactly 3 visible children, same row, similar size.
  const threeItemRows = [];
  for (const el of allElements) {
    const kids = Array.from(el.children).filter(visible);
    if (kids.length !== 3) continue;
    const rects = kids.map((k) => k.getBoundingClientRect());
    const tops = rects.map((r) => r.top);
    if (Math.max(...tops) - Math.min(...tops) >= 24) continue;
    const widths = rects.map((r) => r.width);
    const heights = rects.map((r) => r.height);
    if (Math.max(...widths) / Math.min(...widths) >= 1.2) continue;
    if (Math.max(...heights) / Math.min(...heights) >= 1.5) continue;
    if (widths[0] < 60) continue;
    if (Math.min(...heights) < 80) continue; // cards, not a row of nav links
    threeItemRows.push({
      selector: describe(el),
      itemWidths: widths.map((w) => Math.round(w)),
      itemHeights: heights.map((h) => Math.round(h)),
      itemTexts: kids.map((k) => (k.innerText || "").trim().replace(/\s+/g, " ").slice(0, 32)),
    });
  }

  // Text alignment share among leaf text blocks.
  const blocks = Array.from(document.querySelectorAll("h1, h2, h3, p, li")).filter(
    (el) => visible(el) && el.textContent.trim() && !el.querySelector("h1, h2, h3, p, li")
  );
  const align = { total: blocks.length, center: 0, start: 0, other: 0 };
  for (const el of blocks) {
    const ta = getComputedStyle(el).textAlign;
    if (ta === "center") align.center += 1;
    else if (ta === "left" || ta === "start") align.start += 1;
    else align.other += 1;
  }

  // Filler copy.
  const fillerTerms = ["unlock the power", "unlock your", "next level", "level up", "revolutionize", "seamlessly", "elevate", "empower", "supercharge", "game-changer", "cutting-edge", "ai-powered"];
  const bodyText = document.body.innerText.replace(/\s+/g, " ");
  const fillerHits = [];
  const lowerBody = bodyText.toLowerCase();
  for (const term of fillerTerms) {
    let from = 0;
    while (fillerHits.length < 40) {
      const at = lowerBody.indexOf(term, from);
      if (at === -1) break;
      fillerHits.push({ term, context: bodyText.slice(Math.max(0, at - 24), Math.min(bodyText.length, at + term.length + 36)) });
      from = at + term.length;
    }
  }

  // ---- v0.2 slop family 2, product UI, motion and bar-to-clear evidence ----
  const rgbToHsl = (c) => {
    const r = c.r / 255;
    const g = c.g / 255;
    const b = c.b / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const l = (max + min) / 2;
    let h = 0;
    let s = 0;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
      else if (max === g) h = ((b - r) / d + 2) / 6;
      else h = ((r - g) / d + 4) / 6;
    }
    return { h: h * 360, s: s * 100, l: l * 100 };
  };
  const isCream = (c) => {
    if (!c || c.a < 0.999) return false;
    const x = rgbToHsl(c);
    return x.h >= 25 && x.h <= 70 && x.s >= 6 && x.l >= 84 && x.l <= 98;
  };
  const isRust = (c) => {
    if (!c || c.a < 0.999) return false;
    const x = rgbToHsl(c);
    return x.h >= 4 && x.h <= 32 && x.s >= 40 && x.s <= 90 && x.l >= 26 && x.l <= 58;
  };

  const creamSurfaces = new Map();
  const rustAccents = new Map();
  const noteCream = (c, where) => {
    if (isCream(c)) creamSurfaces.set(hex(c), where);
  };
  const noteRust = (c, where) => {
    if (isRust(c)) rustAccents.set(hex(c), where);
  };
  noteCream(parseColor(getComputedStyle(document.body).backgroundColor), "body");

  const mainEl = document.querySelector("main") || document.body;
  const vh = window.innerHeight;
  const inFirst = (r) => r.bottom > 0 && r.top < vh;
  const uiControls = [];
  const firstViewportUi = [];
  for (const el of allElements) {
    if (!visible(el)) continue;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const tag = el.tagName.toLowerCase();
    const bg = parseColor(cs.backgroundColor);
    if (bg && bg.a >= 0.999 && r.width >= 120 && r.height >= 120) noteCream(bg, describe(el));
    if (parseFloat(cs.borderTopWidth) >= 2) noteRust(parseColor(cs.borderTopColor), describe(el) + " top border");
    if (parseFloat(cs.borderBottomWidth) >= 2) noteRust(parseColor(cs.borderBottomColor), describe(el) + " bottom border");
    const isControl = tag === "button" || tag === "input" || tag === "select" || tag === "textarea" || el.getAttribute("role") === "button";
    if (isControl || tag === "a") {
      noteRust(parseColor(cs.color), describe(el) + " text");
      noteRust(bg, describe(el) + " fill");
    }
    if (["h1", "h2", "h3", "p", "span", "li", "strong", "em"].includes(tag)) {
      noteRust(parseColor(cs.color), describe(el) + " text");
    }
    if (isControl && mainEl.contains(el)) {
      uiControls.push(describe(el));
      if (inFirst(r)) firstViewportUi.push(describe(el));
    }
  }
  const creamList = Array.from(creamSurfaces, ([value, where]) => ({ hex: value, where })).slice(0, 8);
  const rustList = Array.from(rustAccents, ([value, where]) => ({ hex: value, where })).slice(0, 8);
  const warmDefault = { creamSurfaces: creamList, rustAccents: rustList, hit: creamList.length > 0 && rustList.length > 0 };

  const h1El = document.querySelector("h1");
  const h1cs = h1El ? getComputedStyle(h1El) : null;
  const h1Family = h1cs ? h1cs.fontFamily : "";
  const h1Size = h1cs ? Math.round(parseFloat(h1cs.fontSize) * 10) / 10 : 0;
  const h1Serif = /serif/i.test(h1Family) && !/sans-serif/i.test(h1Family) && !/monospace/i.test(h1Family);
  const imageEls = allElements.filter((el) => el.tagName === "IMG" && visible(el));
  const imageList = imageEls.map((el) => ({ src: el.getAttribute("src") || "", alt: el.getAttribute("alt") || "" }));
  const imagesFirst = imageEls.filter((el) => inFirst(el.getBoundingClientRect())).length;
  const illustrationEls = allElements.filter((el) => {
    if (el.tagName.toLowerCase() !== "svg" || !visible(el)) return false;
    const r = el.getBoundingClientRect();
    const labelled = el.getAttribute("role") === "img" || el.hasAttribute("aria-label") || !!el.querySelector("title");
    return labelled && Math.max(r.width, r.height) >= 96;
  });
  const illustrations = illustrationEls.map((el) => {
    const r = el.getBoundingClientRect();
    return {
      label: (el.getAttribute("aria-label") || (el.querySelector("title") || {}).textContent || "").trim().replace(/\s+/g, " ").slice(0, 70),
      width: Math.round(r.width),
      height: Math.round(r.height),
    };
  });
  const illustrationsFirst = illustrationEls.filter((el) => inFirst(el.getBoundingClientRect())).length;
  const editorialHero = {
    h1FontSize: h1Size,
    h1Family: h1Family.slice(0, 80),
    h1Serif,
    firstViewport: { images: imagesFirst, illustrations: illustrationsFirst, uiControls: firstViewportUi.length },
    hit: h1Serif && h1Size >= 56 && imagesFirst + illustrationsFirst + firstViewportUi.length === 0,
  };

  const sheetKeyframes = [];
  for (const sheet of Array.from(document.styleSheets)) {
    let rules = null;
    try {
      rules = sheet.cssRules;
    } catch (error) {
      rules = null;
    }
    if (!rules) continue;
    for (const rule of Array.from(rules)) {
      if (rule.type === CSSRule.KEYFRAMES_RULE || (rule.constructor && rule.constructor.name === "CSSKeyframesRule")) {
        sheetKeyframes.push(rule.name);
      }
    }
  }
  const animatedElements = [];
  const textureElements = [];
  for (const el of allElements) {
    if (!visible(el)) continue;
    const cs = getComputedStyle(el);
    if (cs.animationName && cs.animationName !== "none") {
      animatedElements.push({ selector: describe(el), name: cs.animationName, duration: cs.animationDuration });
    }
    if (cs.backgroundImage && cs.backgroundImage !== "none") {
      textureElements.push({ selector: describe(el), image: cs.backgroundImage.slice(0, 90) });
    }
  }

  const keyframeNames = Array.from(new Set([...sheetKeyframes, ...animatedElements.map((a) => a.name).filter((n) => n && n !== "none")]));

  const numberedProof = [];
  for (const sec of Array.from(document.querySelectorAll("main > section, body > section"))) {
    if (!visible(sec)) continue;
    const ol = sec.querySelector("ol");
    if (!ol || !visible(ol)) continue;
    const items = Array.from(ol.children).filter((li) => visible(li));
    const threeSteps =
      items.length === 3 &&
      items.every((li) => {
        const t = (li.innerText || "").trim();
        return t.length >= 24 && !!li.querySelector("h2, h3, h4, strong, b");
      });
    if (!threeSteps) continue;
    const mediaInside = sec.querySelectorAll("img, svg[role='img'], input, select, textarea, button").length;
    if (mediaInside === 0) {
      const head = sec.querySelector("h1, h2");
      numberedProof.push({
        selector: describe(sec),
        heading: head ? head.textContent.trim().replace(/\s+/g, " ").slice(0, 70) : "",
        items: items.map((li) => (li.innerText || "").trim().replace(/\s+/g, " ").slice(0, 44)),
      });
    }
  }

  const twoPriceCards = [];
  if (window.innerWidth >= 900) {
    for (const el of allElements) {
      const kids = Array.from(el.children).filter(visible);
      if (kids.length !== 2) continue;
      const rects = kids.map((k) => k.getBoundingClientRect());
      const sameRow = Math.abs(rects[0].top - rects[1].top) < 24;
      const similar = Math.abs(rects[0].width - rects[1].width) / Math.max(rects[0].width, rects[1].width) < 0.25;
      const sideBySide = rects[0].right <= rects[1].left + 2 || rects[1].right <= rects[0].left + 2;
      if (!sameRow || !similar || !sideBySide) continue;
      const cards = kids.every((k) => {
        const t = k.innerText || "";
        return /\$\s?\d/.test(t) && !!k.querySelector("a[href], button") && !!k.querySelector("ul, ol");
      });
      if (cards) {
        twoPriceCards.push({ selector: describe(el), cards: kids.map((k) => (k.innerText || "").trim().replace(/\s+/g, " ").slice(0, 48)) });
      }
    }
  }

  const productSignals = {
    warmDefault,
    editorialHero,
    productUi: { controlsInMain: uiControls.length, firstViewportControls: firstViewportUi.length, labels: uiControls.slice(0, 12) },
    visualMix: {
      images: imageList.length,
      imagesFirstViewport: imagesFirst,
      illustrations: illustrations.length,
      illustrationsFirstViewport: illustrationsFirst,
      textures: textureElements.length,
      keyframes: keyframeNames.length,
      animatedElements: animatedElements.length,
    },
    images: imageList.slice(0, 8),
    illustrations,
    numberedProof,
    twoPriceCards,
    motion: { keyframes: keyframeNames, animatedElements: animatedElements.slice(0, 12), textureElements: textureElements.slice(0, 8) },
  };

  const slopSignals = {
    gradients,
    backdropBlur,
    gradientText,
    pills: pills.slice(0, 12),
    pillCount: pills.length,
    emojiLeaves: emojiLeaves.slice(0, 20),
    emojiCount: emojiLeaves.length,
    threeItemRows,
    bigNumbers,
    align,
    fillerHits,
    defaultPaletteHits: Array.from(paletteHits).sort(),
  };

  // 6. Structure and accessible names
  const headings = Array.from(document.querySelectorAll("h1, h2, h3, h4, h5, h6"))
    .filter(visible)
    .map((h) => ({ level: Number(h.tagName[1]), text: h.textContent.trim().replace(/\s+/g, " ").slice(0, 70) }));
  const landmarks = {
    header: document.querySelectorAll("header").length,
    nav: document.querySelectorAll("nav").length,
    main: document.querySelectorAll("main").length,
    footer: document.querySelectorAll("footer").length,
  };
  const images = Array.from(document.querySelectorAll("img")).map((img) => ({ alt: img.getAttribute("alt"), src: img.getAttribute("src") }));
  const svgs = Array.from(document.querySelectorAll("svg"))
    .filter(visible)
    .map((s) => {
      const r = s.getBoundingClientRect();
      return {
        width: Math.round(r.width),
        height: Math.round(r.height),
        label: s.getAttribute("aria-label") || "",
        gradients: s.querySelectorAll("linearGradient, radialGradient").length,
      };
    });
  const unnamedControls = tapNodes
    .filter((el) => {
      const name = (el.getAttribute("aria-label") || el.innerText || el.value || el.getAttribute("placeholder") || "").trim();
      const labelled = el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
      return !name && !labelled;
    })
    .map(describe);
  const outline = Array.from(document.querySelectorAll("main > section, body > section"))
    .filter(visible)
    .map((s) => {
      const head = s.querySelector("h1, h2");
      return { selector: describe(s), heading: head ? head.textContent.trim().replace(/\s+/g, " ").slice(0, 70) : "" };
    });

  const structure = { headings, landmarks, images, svgs, unnamedControls, outline };

  // 7. 200% zoom at desktop width (1440 -> 720 CSS px layout, like browser zoom).
  let zoom200 = null;
  if (window.innerWidth >= 1000) {
    const root = document.documentElement;
    root.style.zoom = "200%";
    void root.offsetWidth;
    const cw = document.body.clientWidth; // layout viewport at 200% zoom (1440 -> 720)
    const sw = root.scrollWidth; // in zoomed pixels; wider than the viewport means sideways scroll
    const vw = window.innerWidth;
    const clippedText = [];
    const offscreenText = [];
    const textEls = Array.from(
      document.querySelectorAll("h1, h2, h3, h4, p, li, a, button, span, strong, em, label, summary, figcaption, blockquote")
    ).filter(visible);
    for (const el of textEls) {
      const hasOwnText = Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.nodeValue.trim());
      if (!hasOwnText) continue;
      const cs = getComputedStyle(el);
      const hiddenX = cs.overflowX === "hidden" || cs.overflowX === "clip";
      const hiddenY = cs.overflowY === "hidden" || cs.overflowY === "clip";
      if ((hiddenX && el.scrollWidth > el.clientWidth + 1) || (hiddenY && el.scrollHeight > el.clientHeight + 1)) {
        clippedText.push({ selector: describe(el), text: el.textContent.trim().replace(/\s+/g, " ").slice(0, 44) });
      }
      const r = el.getBoundingClientRect();
      if (r.right > vw + 1 || r.left < -1) {
        offscreenText.push({
          selector: describe(el),
          text: el.textContent.trim().replace(/\s+/g, " ").slice(0, 44),
          left: Math.round(r.left),
          right: Math.round(r.right),
        });
      }
    }
    root.style.zoom = "";
    void root.offsetWidth;
    zoom200 = {
      viewportWidth: vw,
      layoutWidth: cw,
      bodyScrollWidth: document.body.scrollWidth,
      scrollWidth: sw,
      hasHorizontalScroll: sw > vw + 1,
      clippedTextCount: clippedText.length,
      clippedText: clippedText.slice(0, 10),
      offscreenTextCount: offscreenText.length,
      offscreenText: offscreenText.slice(0, 10),
      pass: !(sw > vw + 1) && clippedText.length === 0 && offscreenText.length === 0,
    };
  }

  return {
    scroll,
    tapTargets: {
      total: tapNodes.length,
      failureCount: tapFailures.length,
      failures: tapFailures,
      min: minTap,
    },
    contrast: {
      textNodesChecked: textChecked,
      placeholdersChecked,
      failureCount: textFailures.length,
      failures: textFailures,
      minRatio: minRatio ? round2(minRatio.ratio) : null,
      minRatioInfo: minRatio,
      minBodyRatio: minBodyRatio ? round2(minBodyRatio.ratio) : null,
      minBodyInfo: minBodyRatio,
    },
    fonts,
    slopSignals,
    productSignals,
    structure,
    zoom200,
  };
}

async function checkStates(page) {
  const emptyOnLoad = await page.evaluate(() => {
    const el = document.querySelector("#box-empty");
    const r = el.getBoundingClientRect();
    return {
      visible: !el.hidden && r.height > 0,
      title: (el.querySelector(".box__empty-title") || {}).textContent || "",
    };
  });

  await page.click("#recipe-submit");
  const afterEmpty = await page.evaluate(() => {
    const el = document.querySelector("#recipe-error");
    const r = el.getBoundingClientRect();
    return {
      errorVisible: !el.hidden && r.height > 0,
      errorText: el.textContent.trim(),
      inputInvalid: document.querySelector("#recipe-link").getAttribute("aria-invalid"),
    };
  });

  await page.fill("#recipe-link", "hi");
  await page.click("#recipe-submit");
  const afterShort = await page.evaluate(() => {
    const el = document.querySelector("#recipe-error");
    return { errorVisible: !el.hidden, errorText: el.textContent.trim(), inputInvalid: document.querySelector("#recipe-link").getAttribute("aria-invalid") };
  });

  const adds = [];
  for (const value of ["Sunday sauce, low and slow", "https://example.com/pie", "Grandma's pancakes"]) {
    await page.fill("#recipe-link", value);
    await page.click("#recipe-submit");
    // Let the 120ms background transition finish before reading computed styles.
    await page.waitForTimeout(350);
    adds.push(
      await page.evaluate(() => {
        const list = document.querySelector("#box-list");
        const success = document.querySelector("#recipe-success");
        const submit = document.querySelector("#recipe-submit");
        const cs = getComputedStyle(submit);
        return {
          items: list.querySelectorAll(".box__item").length,
          titles: Array.from(list.querySelectorAll(".box__item-title")).map((n) => n.textContent),
          successVisible: !success.hidden && success.getBoundingClientRect().height > 0,
          successText: success.textContent.trim(),
          errorHidden: document.querySelector("#recipe-error").hidden,
          emptyHidden: document.querySelector("#box-empty").hidden,
          submitDisabled: submit.disabled,
          submitStyle: { background: cs.backgroundColor, color: cs.color, cursor: cs.cursor },
          focusAfterSubmit: document.activeElement ? document.activeElement.id : "",
        };
      })
    );
  }

  return {
    emptyOnLoad,
    afterEmpty,
    afterShort,
    adds,
    disabledReached: adds[adds.length - 1].submitDisabled === true,
    successReached: adds[0].items === 1 && adds[0].successVisible === true,
    errorReached: afterEmpty.errorVisible === true && afterShort.errorVisible === true,
  };
}

async function checkProductDemo(page) {
  const result = {};

  if (await page.$("#fix-chip")) {
    const before = await page.evaluate(() => ({
      amount: document.getElementById("typed-amount").textContent.trim(),
      status: document.getElementById("fix-status").textContent.trim(),
      pressed: document.getElementById("fix-chip").getAttribute("aria-pressed"),
    }));
    await page.click("#fix-chip");
    await page.waitForTimeout(320);
    const after = await page.evaluate(() => ({
      amount: document.getElementById("typed-amount").textContent.trim(),
      status: document.getElementById("fix-status").textContent.trim(),
      pressed: document.getElementById("fix-chip").getAttribute("aria-pressed"),
      chip: document.getElementById("fix-chip-text").textContent.trim(),
    }));
    result.fixWord = { before, after, works: before.amount === "1 tbs" && after.amount === "1 tbsp" && after.pressed === "true" };
  }

  if (await page.$(".cook-step")) {
    const read = () =>
      page.evaluate(() => ({
        progress: document.getElementById("cook-progress").textContent.trim(),
        bar: document.getElementById("cook-bar").style.width,
        pressed: Array.from(document.querySelectorAll(".cook-step")).map((s) => s.getAttribute("aria-pressed")),
      }));
    const before = await read();
    await page.click(".cook-step");
    await page.click(".cook-step:nth-of-type(2)");
    await page.waitForTimeout(320);
    const after = await read();
    result.cookMode = {
      before,
      after,
      works: before.progress.includes("0 of 4") && after.progress.includes("2 of 4") && after.pressed.filter((p) => p === "true").length === 2,
    };
    await page.click(".cook-step");
    await page.click(".cook-step:nth-of-type(2)");
    await page.waitForTimeout(300);
  }

  return result;
}

const browser = await chromium.launch({ headless: true, args: ["--disable-gpu", "--disable-dev-shm-usage"] });
const viewports = {};
let states = null;
let productDemo = null;

for (const width of [360, 1440]) {
  const context = await browser.newContext({
    viewport: { width, height: 800 },
    deviceScaleFactor: 1,
    reducedMotion: "no-preference",
  });
  const page = await context.newPage();
  const consoleErrors = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push({ type: "console", text: msg.text() });
  });
  page.on("pageerror", (err) => consoleErrors.push({ type: "pageerror", text: err.message }));
  page.on("requestfailed", (req) => {
    const failure = req.failure();
    consoleErrors.push({ type: "requestfailed", text: `${req.url()} ${failure ? failure.errorText : ""}`.trim() });
  });

  await page.goto(url, { waitUntil: "load" });
  await page.evaluate(async () => {
    await document.fonts.ready;
    return true;
  });
  // Let entrance animations finish so screenshots and measurements see the settled page.
  await page.evaluate(async () => {
    await Promise.all(document.getAnimations().map((a) => a.finished.catch(() => {})));
    return true;
  });
  await page.waitForTimeout(120);

  if (shots[width]) {
    mkdirSync(dirname(shots[width]), { recursive: true });
    // Full page, always exactly `width` wide: a page that scrolls sideways is
    // clipped at the viewport edge, which is what a phone at that width shows.
    const fullHeight = await page.evaluate(() => document.documentElement.scrollHeight);
    await page.screenshot({
      path: shots[width],
      fullPage: true,
      animations: "disabled",
      clip: { x: 0, y: 0, width, height: fullHeight },
    });
  }

  const measured = await page.evaluate(measureInPage);

  if (width === 360 && (await page.$("#recipe-form"))) {
    states = await checkStates(page);
  }

  if (width === 360) {
    productDemo = await checkProductDemo(page);
  }

  viewports[String(width)] = {
    viewport: { width, height: 800, deviceScaleFactor: 1 },
    screenshot: shots[width] ? args["shot-" + width] : null,
    scroll: measured.scroll,
    tapTargets: measured.tapTargets,
    contrast: measured.contrast,
    zoom200: measured.zoom200,
    consoleErrors,
    fonts: measured.fonts,
    slopSignals: measured.slopSignals,
    productSignals: measured.productSignals,
    structure: measured.structure,
  };

  await context.close();
}

const reducedContext = await browser.newContext({ viewport: { width: 1440, height: 800 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
const reducedPage = await reducedContext.newPage();
await reducedPage.goto(url, { waitUntil: "load" });
await reducedPage.evaluate(async () => {
  await document.fonts.ready;
  return true;
});
const reducedMotion = await reducedPage.evaluate(() => {
  const bad = [];
  for (const el of Array.from(document.querySelectorAll("body *"))) {
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") continue;
    const anim = cs.animationName && cs.animationName !== "none";
    const trans = cs.transitionDuration && cs.transitionDuration.split(",").some((d) => parseFloat(d) > 0);
    if (anim || trans) {
      bad.push({ selector: el.tagName.toLowerCase() + (el.id ? "#" + el.id : ""), animation: cs.animationName, transition: cs.transitionDuration });
    }
  }
  return { elementsWithMotion: bad.length, examples: bad.slice(0, 8), pass: bad.length === 0 };
});
await reducedContext.close();

const chromiumVersion = browser.version();
await browser.close();

const report = {
  label,
  page: args.page,
  measuredAt: new Date().toISOString(),
  chromium: chromiumVersion,
  url,
  viewports,
  states,
  productDemo,
  reducedMotion,
};

if (outPath) {
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, JSON.stringify(report, null, 2) + "\n", "utf8");
}

for (const width of [360, 1440]) {
  const v = viewports[String(width)];
  const c = v.contrast;
  console.log(
    `[${label}] ${width}px: overflow=${v.scroll.hasHorizontalScroll ? "YES" : "no"} (scrollWidth ${v.scroll.scrollWidth} vs ${v.scroll.innerWidth}) | ` +
      `contrast min=${c.minRatio}:1, body min=${c.minBodyRatio}:1, failures=${c.failureCount}/${c.textNodesChecked} | ` +
      `tap failures=${v.tapTargets.failureCount}/${v.tapTargets.total} (min ${v.tapTargets.min ? v.tapTargets.min.width + "x" + v.tapTargets.min.height : "n/a"}) | ` +
      `zoom200=${v.zoom200 ? (v.zoom200.pass ? "pass" : "FAIL") + " (layout " + v.zoom200.layoutWidth + ", scrollWidth " + v.zoom200.scrollWidth + ", clipped " + v.zoom200.clippedTextCount + ", offscreen " + v.zoom200.offscreenTextCount + ")" : "n/a"} | ` +
      `console errors=${v.consoleErrors.length} | fonts=${Object.keys(v.fonts.countsByPrimaryFamily).join("+")}`
  );
}
if (states) {
  console.log(
    `[${label}] states: empty=${states.emptyOnLoad.visible ? "yes" : "no"}, error=${states.errorReached ? "yes" : "no"}, success=${states.successReached ? "yes" : "no"}, disabled=${states.disabledReached ? "yes" : "no"}`
  );
}
if (productDemo && Object.keys(productDemo).length) {
  const parts = [];
  if (productDemo.fixWord) parts.push(`fix=${productDemo.fixWord.works ? "yes (1 tbs -> 1 tbsp)" : "NO"}`);
  if (productDemo.cookMode) parts.push(`cook=${productDemo.cookMode.works ? "yes (" + productDemo.cookMode.after.progress + ")" : "NO"}`);
  console.log(`[${label}] product demo: ${parts.join(", ")}`);
}
console.log(`[${label}] reduced motion: ${reducedMotion.pass ? "pass" : "FAIL"} (elements with motion: ${reducedMotion.elementsWithMotion})`);
if (outPath) console.log(`[${label}] wrote ${args.out}`);
