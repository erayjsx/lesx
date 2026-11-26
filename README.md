# Lesx

One system. Every framework.

Lesx is a minimal, tree-shakeable UI library for React, Vue, Svelte, and Web Components. Built on Vercel UI SDK (`0.1.0-beta.17`) for focus, keyboard, form, and async action behavior, Lesx provides a unified design system, typed props (`size`, `variant`, `invalid`, `tone`), and static CSS cascade layers across all four targets.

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

Install the single `lesx-ui` package with `npm install lesx-ui` after its first npm release. For React, Vue, and Svelte, import from `lesx-ui/react`, `lesx-ui/vue`, or `lesx-ui/svelte`. Import `lesx-ui/styles` once in your app entry.

```tsx
import { Button, Checkbox } from "lesx-ui/react";
import "lesx-ui/styles";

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

Compose `Field` and `FieldLabel` with `Input`, `InputGroup`, `Textarea`, `Checkbox`, `Switch`, `RadioGroup`, or `Select`. In React, Vue, and Svelte, pass typed props directly (`size="sm" | "md" | "lg"`, `variant`, `invalid`, `resize`, `labelStyle`):

```tsx
import { Field, FieldLabel, Input } from "lesx-ui/react";

<Field labelStyle="floating" name="email">
  <FieldLabel className="lesx-field-label">Email</FieldLabel>
  <Input type="email" placeholder=" " size="md" variant="outline" />
</Field>;
```

In plain HTML, use the corresponding `data-size`, `data-variant`, `data-label`, and `aria-invalid="true"` attributes.

### Vanilla JavaScript

```js
import "lesx-ui/web/button";
import "lesx-ui/web/checkbox";
import "lesx-ui/styles";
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

Import `lesx-ui/styles` for all component styles. The default theme follows the OS. Set `data-lesx-theme="light|dark|system"` on the document or a container to pick a theme. Override `--lesx-*` variables in your own stylesheet to customize a subtree. The opt-in `lesx-ui/styles/reset.css` applies box sizing under `data-lesx-reset`.

`lesx-ui/tokens` holds typed design values and generates the bundled token CSS. `lesx-ui/core` holds the shared component contracts. `lesx-ui/styles` exposes the typed `recipe` and `buttonClass` functions and uses static CSS cascade layers.

UI SDK is pinned to `0.1.0-beta.17` across the four adapters. [UI SDK source and license](https://github.com/vercel-labs/ui)

`lesx-ui/icons` exposes framework-independent Lucide icon data and `renderIcon` for SVG output.

## Kripto component catalog

The docs [Preview](apps/docs/src/content/docs/preview.mdx) at `/preview/` lists every component; each component page has live examples. In React, Vue and Svelte, import the named components from the framework adapter. In plain HTML, register the corresponding `lesx-ui/web/<entry>` module and render its parts. Import `lesx-ui/styles` once for all components.

| Group           | Components                                                                                    |
| --------------- | --------------------------------------------------------------------------------------------- |
| Form controls   | Button, ButtonGroup, IconButton, Checkbox, Field, Input, Radio, Select, Slider, Switch, Textarea, Combobox |
| Navigation      | Accordion, Breadcrumb, Carousel, Header, MobileMenu, NavigationMenu, Pagination, Sidebar, Tabs |
| Overlays        | AlertDialog, CommandMenu, ContextMenu, Dialog, Dropdown, Menu, Popup, Sheet, Toast, Tooltip   |
| Layout and data | Alert, Avatar, Badge, Card, Chart, Kbd, Progress, RouteProgress, ScrollShadow, Separator, Skeleton, Spinner, Table |

Chart engines (`echarts` and `plotly.js-geo-dist-min`) are optional peer dependencies loaded dynamically only when `<Chart>` is rendered, keeping UI-only installs minimal. Import individual stylesheets (e.g. `lesx-ui/styles/tokens.css` and `lesx-ui/styles/button.css`) if you only need a subset of styles.

Nuxt-specific examples are now composed with SDK parts or native markup. CommandMenu combines Dialog and Command. MobileMenu uses Drawer, Popup uses Popover, and ScrollShadow uses ScrollArea. Badge, Card, Header, Sidebar, and Skeleton also have native HTML examples that only require CSS.

For a Chart, pass `data={{ type, labels, values, colors?, height? }}` to the framework adapter. For Web Components, assign the same object to `lesx-chart.data`. Give the chart an accessible label that summarizes the plotted data. For a sortable Table use a native `table` with a `button[data-sort]` inside each sortable column header. Drive RouteProgress with the adapter's `pending` prop or the Web element's `start()` and `finish()` methods.
