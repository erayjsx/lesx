---
title: Styling
description: Use Lesx defaults and customize them with CSS variables.
---

Import the shared styles once in your app entry.

```ts
import "lesx-ui/styles";
```

The stylesheet supplies the default design for Lesx components and organizes rules into cascade layers. Use component props for supported variations such as button size and appearance. For a custom theme, set the CSS variables on the document or a container.

```css
.settings-panel {
  --lesx-color-surface: #24232c;
  --lesx-color-foreground: #f4f3f8;
}
```

See [Colors](/customization/colors/) for semantic color tokens and [Dark Mode](/customization/dark_mode/) for theme selection.
