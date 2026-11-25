---
title: Theming
description: Customize the shared Lesx theme and corner radius.
---
## Radius

Every corner in Lesx is a multiple of one variable, `--lesx-radius` (default `0.4375rem`). Change it once and buttons, inputs, tabs, menus, dialogs and toasts all scale together and keep their proportions.

```css
:root {
  --lesx-radius: 0.75rem; /* rounder */
  /* --lesx-radius: 0rem; square everything (use a unit: calc() rejects a bare 0) */
}
```

Set it on `:root`: the scale below is computed there. Components use the scale, never raw values:

| Token | Factor | At the default | Used by |
| --- | --- | --- | --- |
| `--lesx-radius-xs` | 0.71× | 5px | checkbox |
| `--lesx-radius-sm` | 0.86× | 6px | menu items |
| `--lesx-radius-md` | 1× | 7px | button, icon button, button group, tabs |
| `--lesx-radius-lg` | 1.14× | 8px | input, select |
| `--lesx-radius-xl` | 1.43× | 10px | menu, dropdown, select list |
| `--lesx-radius-2xl` | 1.71× | 12px | popup, context menu |
| `--lesx-radius-3xl` | 2× | 14px | card, dialog, toast |
| `--lesx-radius-4xl` | 2.29× | 16px | sheet top corners |
| `--lesx-radius-5xl` | 2.86× | 20px | command menu |
| `--lesx-radius-full` | 1000× | pill | switch, badge |
