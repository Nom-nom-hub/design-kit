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
        fontSize: round2(w.fontSize),
        fontWeight: parseInt(getComputedStyle(el).fontWeight, 10) || 400,
        fg: w.fgHex,
        bg: w.bgHex,
      },
      4.5,
      "placeholder"
    );
  }
