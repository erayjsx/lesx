---
title: Dark Mode
description: Follow the operating system or set a Lesx theme explicitly.
---

Import `lesx-ui/styles` once. Lesx follows the operating system by default. Set `data-lesx-theme` on the document root to override it.

```html
<html lang="en" data-lesx-theme="dark">
```

Use `light` or `dark` to lock the appearance. Use `system` to follow the operating system. The attribute also works on a container when only part of the page needs a different theme.

Apply a saved theme to the document before the first paint to avoid a flash of the default theme. See [Theming](/customization/theming/) for radius and token overrides.
