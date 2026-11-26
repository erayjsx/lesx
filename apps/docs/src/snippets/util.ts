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
    react: `import { ${list} } from "lesx-ui/react";\nimport "lesx-ui/styles";\n\n${markup}`,
    vue: `<script setup lang="ts">\nimport { ${list} } from "lesx-ui/vue";\nimport "lesx-ui/styles";\n</script>\n\n<template>\n${indent(markup, "  ")}\n</template>`,
    svelte: `<script lang="ts">\n  import { ${list} } from "lesx-ui/svelte";\n  import "lesx-ui/styles";\n</script>\n\n${markup}`,
    web,
    ...extra,
  };
}
