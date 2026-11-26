import type { Framework } from "../frameworks";

export type Snippet = Record<Framework, string>;

const indent = (text: string, by: string) => text.split("\n").map((line) => (line ? by + line : line)).join("\n");

/**
 * For markup that reads the same in React, Vue and Svelte (no expressions, no event handlers):
 * writes each framework's imports around it. `web` is the plain HTML version.
 */
export function same(names: string[], markup: string, web: string, extra: Partial<Snippet> = {}): Snippet {
  const list = names.join(", ");
  return {
    react: `import { ${list} } from "lesx/react";\nimport "lesx/styles";\n\n${markup}`,
    vue: `<script setup lang="ts">\nimport { ${list} } from "lesx/vue";\nimport "lesx/styles";\n</script>\n\n<template>\n${indent(markup, "  ")}\n</template>`,
    svelte: `<script lang="ts">\n  import { ${list} } from "lesx/svelte";\n  import "lesx/styles";\n</script>\n\n${markup}`,
    web,
    ...extra,
  };
}
