import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = fileURLToPath(new URL("../", import.meta.url));
const output = join(packageRoot, "dist");
const manifest = await readManifest(packageRoot);
const workspaces = new Map(
  await Promise.all(
    Object.keys(manifest.devDependencies).map(async (name) => {
      const module = name.slice("@lesx/".length);
      const root = join(packageRoot, "..", module);
      return [
        name,
        { module, root, exports: (await readManifest(root)).exports },
      ];
    }),
  ),
);

await rm(output, { recursive: true, force: true });
await mkdir(output);

for (const workspace of workspaces.values()) {
  await cp(join(workspace.root, "dist"), join(output, workspace.module), {
    recursive: true,
    filter: (src) => !src.endsWith(".map"),
  });
}

const internalImport =
  /(?<quote>["'])(?<name>@lesx\/[\w-]+)(?<subpath>\/[^"']*)?\k<quote>/g;
for (const path of await readdir(output, { recursive: true })) {
  if (!/\.(?:js|d\.ts|svelte)$/.test(path)) continue;
  const file = join(output, path);
  const source = await readFile(file, "utf8");
  const rewritten = source.replace(
    internalImport,
    (_match, quote, name, subpath = "") => {
      const workspace = workspaces.get(name);
      const entry = workspace?.exports[`.${subpath}`];
      const target =
        typeof entry === "string" ? entry : (entry?.default ?? entry?.svelte);
      if (!target)
        throw new Error(
          `Unresolved package export: ${name}${subpath} in ${path}`,
        );
      const importPath = relative(
        dirname(file),
        join(output, workspace.module, target.slice("./dist/".length)),
      )
        .split(sep)
        .join("/");
      return `${quote}${importPath.startsWith(".") ? importPath : `./${importPath}`}${quote}`;
    },
  );
  if (rewritten !== source) await writeFile(file, rewritten);
}

// Flatten dist/styles/index.css into a single self-contained stylesheet (no nested @import)
// so it works reliably across Vite, Nuxt, Next.js, PostCSS, Tailwind v4, and direct <link> tags.
const stylesDir = join(output, "styles");
const seenCss = new Set();
const layerHeader =
  "@layer ui-sdk, lesx.reset, lesx.tokens, lesx.base, lesx.components, lesx.utilities;";

async function inlineCss(filePath) {
  if (seenCss.has(filePath)) return "";
  seenCss.add(filePath);
  let css = await readFile(filePath, "utf8");
  css = css.replace(/^\s*@layer\s+ui-sdk[^;]*;\s*\n?/gm, "");
  const parts = [];
  let lastIndex = 0;
  for (const match of css.matchAll(/@import\s+["'](\.[^"']+)["']\s*;\s*\n?/g)) {
    parts.push(css.slice(lastIndex, match.index));
    const importedPath = join(dirname(filePath), match[1]);
    parts.push(await inlineCss(importedPath));
    lastIndex = match.index + match[0].length;
  }
  parts.push(css.slice(lastIndex));
  return parts.join("");
}

const bundledCss = `${layerHeader}\n${await inlineCss(join(stylesDir, "index.css"))}`;
await writeFile(join(stylesDir, "index.css"), bundledCss);

// Keep the Node entry CSS-free for server-side style helpers.
await writeFile(
  join(output, "styles", "with-css.js"),
  'import "./index.css";\nexport * from "./index.js";\n',
);

// Sync README and LICENSE from repo root into the publishable package.
const repoRoot = join(packageRoot, "..", "..");
await cp(join(repoRoot, "README.md"), join(packageRoot, "README.md"));
await cp(join(repoRoot, "LICENSE"), join(packageRoot, "LICENSE"));

// Verify every explicit export target exists on disk before packing/publishing.
const { access } = await import("node:fs/promises");
for (const [subpath, entry] of Object.entries(manifest.exports ?? {})) {
  if (subpath.includes("*")) continue;
  const targets = typeof entry === "string" ? [entry] : Object.values(entry);
  for (const target of targets) {
    try {
      await access(join(packageRoot, target));
    } catch {
      throw new Error(`Missing export target for "${subpath}": ${target}`);
    }
  }
}

async function readManifest(folder) {
  return JSON.parse(await readFile(join(folder, "package.json"), "utf8"));
}
