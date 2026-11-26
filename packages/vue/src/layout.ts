import { skeletonStyle, type BadgeOptions, type SidebarVariant, type SkeletonOptions } from "@lesx/core";
import { h, type FunctionalComponent, type HTMLAttributes } from "vue";

export const Badge: FunctionalComponent<
  HTMLAttributes & BadgeOptions
> = ({ tone = "neutral", size, variant, ...props }, { slots }) =>
  h(
    "span",
    { ...props, class: ["lesx-badge", props.class], "data-tone": tone, "data-size": size, "data-variant": variant },
    slots.default?.(),
  );

export const Card: FunctionalComponent<HTMLAttributes & { variant?: "default" | "cover" }> = ({ variant, ...props }, { slots }) =>
  h(
    "article",
    { ...props, class: ["lesx-card", props.class], "data-variant": variant },
    slots.default?.(),
  );

export const Header: FunctionalComponent<HTMLAttributes> = (props, { slots }) =>
  h(
    "header",
    { ...props, class: ["lesx-header", props.class] },
    slots.default?.(),
  );

export const Sidebar: FunctionalComponent<
  HTMLAttributes & { variant?: SidebarVariant; collapsed?: boolean }
> = (
  { variant = "normal", collapsed = false, "aria-label": label = "Sidebar", ...props },
  { slots },
) =>
  h(
    "aside",
    {
      ...props,
      class: ["lesx-sidebar", props.class],
      "data-variant": variant,
      "data-collapsed": collapsed || undefined,
      "aria-label": label,
    },
    [
      slots.header && h("header", { class: "lesx-sidebar-header" }, slots.header()),
      h("div", { class: "lesx-sidebar-content" }, slots.default?.()),
      slots.footer && h("footer", { class: "lesx-sidebar-footer" }, slots.footer()),
    ],
  );

export const Nav: FunctionalComponent<HTMLAttributes> = (
  { "aria-label": label = "Navigation", ...props },
  { slots },
) =>
  h(
    "nav",
    {
      ...props,
      class: ["lesx-navigation-menu", props.class],
      "aria-label": label,
    },
    slots.default?.(),
  );

export const Skeleton: FunctionalComponent<HTMLAttributes & SkeletonOptions> = ({ variant, animation, width, height, ...props }) =>
  h("span", {
    ...props,
    class: ["lesx-skeleton", props.class],
    "data-variant": variant,
    "data-animation": animation,
    style: [skeletonStyle({ width, height }), props.style],
    "aria-hidden": "true",
  });

for (const component of [Badge, Card, Header, Sidebar, Nav, Skeleton]) {
  component.inheritAttrs = false;
}
