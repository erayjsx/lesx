# Lesx

One system. Every framework.

Lesx is a UI library for React, Vue, Svelte, and Web Components. Button, Checkbox, Input, Textarea, Switch, and RadioGroup are available in all four targets, with the same Kripto-inspired styles. Vercel UI SDK provides focus, keyboard, form, and async action behavior. Lesx supplies the styling and theme.

## Develop

Use Node.js 24 and Bun 1.4.4.

```sh
bun install
bun run build
bun run check-types
bun run test
bun run playwright install chromium
bun run test:browser
bun run dev --filter=react-playground
```

The React, Vue, Svelte, and Web playgrounds run on ports 4173 through 4176. Use the corresponding `*-playground` filter or `--filter=docs` for the Starlight site.

## Use in an app

Install the single `lesx` package with `npm install lesx` after its first npm release. For React, Vue, and Svelte, import from `lesx/react`, `lesx/vue`, or `lesx/svelte`. Import `lesx/styles` once in your app entry.

```tsx
import { Button, Checkbox } from "lesx/react";
import "lesx/styles";

<Button variant="outline" size="lg" onClick={() => savePreferences()}>
  Save preferences
</Button>

<label className="lesx-checkbox-row">
  <Checkbox className="lesx-checkbox" name="updates" />
  Receive updates
</label>
```

Button variants are `primary`, `quiet`, `danger`, `danger-quiet`, and `outline`. Sizes are `sm`, `md`, and `lg`. The defaults are `primary` and `md`. Return a promise from the action handler to activate UI SDK's pending state. Add `lesx-checkbox-card` to the label for the card appearance. The framework adapters retain the SDK's native controlled and uncontrolled Checkbox APIs.

### Form fields

Compose `Field` and `FieldLabel` with `Input`, `Textarea`, or `Switch` to link the control to its label and form name. For example, in React:

```tsx
import { Field, FieldLabel, Input } from "lesx/react";

<Field className="lesx-field lesx-input-floating" name="email">
  <FieldLabel className="lesx-field-label">Email</FieldLabel>
  <Input className="lesx-input" type="email" placeholder=" " />
</Field>;
```

Use `lesx-textarea` for a multiline field. For a switch, use `lesx-switch-field` on `Field`, `lesx-switch-label` on `FieldLabel`, and `lesx-switch-track` and `lesx-switch-thumb` on the respective parts. Set `data-size="sm"` or `data-size="lg"` on the switch field to change its size.

### Vanilla JavaScript

```js
import "lesx/web/button";
import "lesx/web/checkbox";
import "lesx/styles";
```

```html
<ui-button>
  <button
    type="button"
    class="lesx-button lesx-button--outline lesx-button--lg"
  >
    Save preferences
  </button>
</ui-button>

<label class="lesx-checkbox-row">
  <ui-checkbox class="lesx-checkbox" name="updates"></ui-checkbox>
  Receive updates
</label>
```

The Web adapter registers UI SDK's light-DOM elements. Set Button behavior attributes on `ui-button` and appearance classes on the inner native button. Listen for the host's `action` event and call `event.detail.waitUntil(promise)` for a pending action.

### Themes and smaller CSS imports

Import `lesx/styles` for all component styles. The default theme follows the OS. Set `data-lesx-theme="light|dark|system"` on the document or a container to pick a theme. Override `--lesx-*` variables in your own stylesheet to customize a subtree. The opt-in `lesx/styles/reset.css` applies box sizing under `data-lesx-reset`.

`lesx/tokens` holds typed design values and generates the bundled token CSS. `lesx/core` holds the shared component contracts. `lesx/styles` exposes the typed `recipe` and `buttonClass` functions and uses static CSS cascade layers.

UI SDK is pinned to `0.1.0-beta.17` across the four adapters. [UI SDK source and license](https://github.com/vercel-labs/ui)

`lesx/icons` exposes framework-independent Lucide icon data and `renderIcon` for SVG output.

## Kripto component catalog

The docs [Quick Start](apps/docs/src/content/docs/guides/quick-start.mdx) at `/guides/quick-start/` lists every component; each component page has live examples. In React, Vue and Svelte, import the named components from the framework adapter. In plain HTML, register the corresponding `lesx/web/<entry>` module and render its parts. Import `lesx/styles` once for all components.

| Group           | Components                                                                                    |
| --------------- | --------------------------------------------------------------------------------------------- |
| Form controls   | Button, Checkbox, Input, Radio, Select, Switch, Textarea, Combobox                            |
| Navigation      | Accordion, Carousel, Header, MobileMenu, NavigationMenu, Pagination, Sidebar, Tabs            |
| Overlays        | CommandMenu, ContextMenu, Dialog, Menu, Popup, Toast, Tooltip |
| Layout and data | Badge, Card, Chart, RouteProgress, ScrollShadow, Skeleton, Table                              |

Nuxt-specific examples are now composed with SDK parts or native markup. CommandMenu combines Dialog and Command. MobileMenu uses Drawer, Popup uses Popover, and ScrollShadow uses ScrollArea. Badge, Card, Header, Sidebar, and Skeleton also have native HTML examples that only require CSS.

For a Chart, pass `data={{ type, labels, values, colors?, height? }}` to the framework adapter. For Web Components, assign the same object to `lesx-chart.data`. Give the chart an accessible label that summarizes the plotted data. For a sortable Table use a native `table` with a `button[data-sort]` inside each sortable column header. Drive RouteProgress with the adapter's `pending` prop or the Web element's `start()` and `finish()` methods.
