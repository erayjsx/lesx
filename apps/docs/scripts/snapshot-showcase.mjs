// Captures each component's real rendered markup from a running docs dev server
// (default http://localhost:4321) into src/data/showcase.json for the Quick Start grid.
// Overlays are opened first so the tile shows the open panel. Run: node scripts/snapshot-showcase.mjs
import { chromium } from "@playwright/test";
import { readdirSync, writeFileSync, mkdirSync } from "node:fs";

const base = process.argv[2] ?? "http://localhost:4321";
const dir = new URL("../src/content/docs/components/", import.meta.url);
// Sidebar relies on its example page's scoped CSS; it keeps its sketch in the grid.
const slugs = readdirSync(dir).map((f) => f.replace(/\.mdx?$/, "")).filter((s) => s !== "sidebar");
// slug -> [trigger selector, action, selectors to capture after opening]
const open = {
  dialog: ["main [data-lesx-preview] ui-dialog-trigger button", "click", [".lesx-dialog:not([hidden])"]],
  popup: ["main [data-lesx-preview] ui-popover-trigger button", "click", [".lesx-popup-content:not([hidden])"]],
  menu: ["main [data-lesx-preview] ui-menu-trigger button", "click", ["main [data-lesx-preview] ui-menu-trigger", ".lesx-menu-content:not([hidden])"]],
  dropdown: ["main [data-lesx-preview] ui-popover-trigger button", "click", ["main [data-lesx-preview] ui-popover-trigger", ".lesx-dropdown-content:not([hidden])"]],
  tooltip: ["main [data-lesx-preview] ui-tooltip-trigger button", "hover", [".lesx-tooltip:not([hidden])", "main [data-lesx-preview] ui-tooltip-trigger"]],
  select: ["main [data-lesx-preview] .lesx-select-trigger", "click", ["main [data-lesx-preview] ui-select-trigger", ".lesx-select-content:not([hidden])"]],
  combobox: ["main [data-lesx-preview] [data-slot=combobox-trigger]", "click", ["main [data-lesx-preview] .lesx-combobox-field", "[data-slot=combobox-content]:not([hidden])"]],
  "command-menu": ["main [data-lesx-preview] ui-dialog-trigger button", "click", [".lesx-command-panel:not([hidden])"]],
  sheet: ["main [data-lesx-preview] ui-drawer-trigger button", "click", [".lesx-sheet-panel:not([hidden])"]],
  "context-menu": ["main [data-lesx-preview] ui-menu-context-trigger", "contextmenu", [".lesx-context-content:not([hidden])"]],
  toast: ["main [data-lesx-preview] [data-toast-example]", "click", [".lesx-toast"]],
  "navigation-menu": ["main [data-lesx-preview] .lesx-navigation-trigger", "click", ["main [data-lesx-preview] .lesx-navigation-list"]],
};

const b = await chromium.launch();
const out = {};
for (const slug of slugs) {
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  await p.goto(`${base}/components/${slug}/`, { waitUntil: "networkidle" });
  let selectors = ["main [data-lesx-preview] .row, main [data-lesx-preview] .sample"];
  if (open[slug]) {
    const [trigger, action, sel] = open[slug];
    const t = p.locator(trigger).first();
    if (action === "hover") await t.hover();
    else if (action === "contextmenu") await t.click({ button: "right" });
    else await t.click();
    await p.waitForTimeout(700);
    selectors = sel;
  }
  out[slug] = await p.evaluate((sels) => sels.map((s) => {
    const el = document.querySelector(s);
    if (!el) return "";
    const c = el.cloneNode(true);
    for (const n of [c, ...c.querySelectorAll("*")]) {
      if (n.hasAttribute("popover") || n.hasAttribute("data-open")) n.removeAttribute("style"); n.removeAttribute("id"); n.removeAttribute("popover"); n.removeAttribute("href"); n.removeAttribute("tabindex"); n.removeAttribute("aria-controls"); n.removeAttribute("aria-labelledby"); n.removeAttribute("aria-describedby");
      for (const a of [...n.attributes]) if (a.name.startsWith("data-astro") || a.name === "data-starting-style" || a.name === "data-ending-style") n.removeAttribute(a.name);
    }
    for (const s of c.querySelectorAll("script, template, [hidden]:not(.lesx-carousel-slide *)")) s.remove();
    // Keep real styling but stop the custom elements from upgrading again inside the tile.
    return c.outerHTML.replace(/<(\/?)ui-(?!button\b|carousel-indicator\b)([a-z-]+)/g, "<$1lx-$2");
  }).join(""), selectors);
  console.log(slug, out[slug].length);
  await p.close();
}
await b.close();
mkdirSync(new URL("../src/data/", import.meta.url), { recursive: true });
writeFileSync(new URL("../src/data/showcase.json", import.meta.url), JSON.stringify(out, null, 1));
