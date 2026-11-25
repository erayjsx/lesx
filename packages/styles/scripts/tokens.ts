import { writeFileSync } from "node:fs";
import {
  componentTokens,
  darkTokens,
  lightTokens,
  primitiveTokens,
} from "@lesx/tokens";

function declarations(tokens: Record<string, string>) {
  return Object.entries(tokens)
    .map(([name, value]) => `--lesx-${name}: ${value};`)
    .join("\n");
}

writeFileSync(
  new URL("../dist/tokens.css", import.meta.url),
  `@layer ui-sdk, lesx.reset, lesx.tokens, lesx.base, lesx.components, lesx.utilities;
@layer lesx.tokens {
  :root {
    ${declarations({ ...primitiveTokens, ...componentTokens })}
  }
  :root, [data-lesx-theme="light"], [data-lesx-theme="system"] {
    ${declarations(lightTokens)}
  }
  [data-lesx-theme="dark"] {
    ${declarations(darkTokens)}
  }
  @media (prefers-color-scheme: dark) {
    :root:not([data-lesx-theme]), [data-lesx-theme="system"] {
      ${declarations(darkTokens)}
    }
  }
}
`,
);
