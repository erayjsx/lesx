const palette = {
  white: "#fff",
  black: "#000",
  zinc50: "#f8f8fa",
  zinc100: "#f4f3f8",
  zinc200: "#e4e3eb",
  zinc400: "#a5a2b0",
  zinc450: "#b0aebb",
  zinc500: "#797789",
  zinc600: "#5e5d6c",
  zinc700: "#3a3945",
  zinc900: "#22212c",
  zinc950: "#17161d",
  rose300: "#e38a94",
  rose700: "#963f49",
  rose950: "#241519",
} as const;

const alias = (color: keyof typeof palette) =>
  `var(--lesx-palette-${color})` as const;

export const primitiveTokens = {
  ...Object.fromEntries(
    Object.entries(palette).map(([key, value]) => [`palette-${key}`, value]),
  ),
  "font-sans": "system-ui, sans-serif",
  "font-size-xs": ".75rem",
  "font-size-sm": ".8125rem",
  "font-size-md": ".875rem",
  "spacing-2": ".5rem",
  "spacing-3": ".75rem",
  "spacing-4": "1rem",
  /** The one radius knob: every component radius is a multiple of it. */
  radius: ".4375rem",
  "radius-xs": "calc(var(--lesx-radius) * 0.7143)", // .3125rem at the default
  "radius-sm": "calc(var(--lesx-radius) * 0.8571)", // .375rem at the default
  "radius-md": "var(--lesx-radius)", // .4375rem at the default
  "radius-lg": "calc(var(--lesx-radius) * 1.1429)", // .5rem at the default
  "radius-xl": "calc(var(--lesx-radius) * 1.4286)", // .625rem at the default
  "radius-2xl": "calc(var(--lesx-radius) * 1.7143)", // .75rem at the default
  "radius-3xl": "calc(var(--lesx-radius) * 2)", // .875rem at the default
  "radius-4xl": "calc(var(--lesx-radius) * 2.2857)", // 1rem at the default
  "radius-5xl": "calc(var(--lesx-radius) * 2.8571)", // 1.25rem at the default
  /** Pills (tabs, switch, badges): fully round at any normal radius, square when the radius is 0. */
  "radius-full": "calc(var(--lesx-radius) * 1000)",
  /** How far clickable components shrink while pressed; 1 turns the effect off. */
  "press-scale": ".97",
  "duration-fast": "140ms",
  /** Floating panels (menus, dropdowns, popovers, selects): a translucent surface over a strong blur. */
  "popup-surface": "color-mix(in srgb, var(--lesx-color-surface) 52%, transparent)",
  "popup-border": "color-mix(in srgb, var(--lesx-color-foreground) 5%, transparent)",
  "popup-shadow": "0 2px 5px -2px rgb(23 22 29 / 12%), 0 12px 28px -10px rgb(23 22 29 / 17%)",
  "popup-blur": "blur(40px) saturate(1.8)",
  "duration-motion": "260ms",
  "ease-standard": "cubic-bezier(.2, .75, .25, 1)",
  /** A light spring with a small overshoot, for things that move into place (thumbs, indicators). */
  "ease-spring": "linear(0, .21 6%, .62 15%, .9 24%, 1.03 33%, 1.06 41%, 1.04 51%, 1.01 63%, 1)",
  "duration-spring": "420ms",
} as const;

export const lightTokens = {
  "color-background": alias("zinc50"),
  "color-foreground": alias("zinc900"),
  "color-surface": alias("white"),
  "color-primary": alias("black"),
  "color-on-primary": alias("white"),
  /** A translucent hairline: it sits lightly on any surface. */
  "color-border": "color-mix(in srgb, var(--lesx-color-foreground) 9%, transparent)",
  "color-control": alias("zinc500"),
  "color-danger": alias("rose700"),
  "color-on-danger": alias("white"),
  "color-focus": alias("black"),
  "color-muted": alias("zinc600"),
} as const;

export const darkTokens = {
  "color-background": alias("zinc950"),
  "color-foreground": alias("zinc100"),
  "color-surface": alias("zinc900"),
  "color-primary": alias("zinc100"),
  "color-on-primary": alias("zinc900"),
  "color-border": "color-mix(in srgb, var(--lesx-color-foreground) 10%, transparent)",
  "color-control": alias("zinc400"),
  "color-danger": alias("rose300"),
  "color-on-danger": alias("rose950"),
  "color-focus": alias("zinc100"),
  "color-muted": alias("zinc450"),
} as const satisfies Record<keyof typeof lightTokens, string>;

export const componentTokens = {
  "button-height": "2rem",
  "button-height-sm": "1.75rem",
  "button-height-lg": "2.5rem",
  "input-height-sm": "1.875rem",
  "input-height": "2.25rem",
  "input-height-lg": "2.75rem",
  "textarea-min-height": "6rem",
  "checkbox-size": "1.125rem",
  "dialog-enter-duration": "240ms",
  "dialog-exit-duration": "160ms",
  "dialog-ease": "cubic-bezier(.2, .8, .2, 1)",
} as const;
