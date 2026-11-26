import { skeletonStyle, type BadgeOptions, type SidebarVariant, type SkeletonOptions } from "@lesx/core";
import { sidebarToggleClass, sidebarToggleIcon, sidebarTooltipClass } from "@lesx/styles";
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui-sdk/vue/tooltip";
import { defineComponent, h, type FunctionalComponent, type HTMLAttributes, type PropType } from "vue";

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

export const Sidebar = defineComponent({
  name: "LesxSidebar",
  inheritAttrs: false,
  props: {
    variant: { type: String as PropType<SidebarVariant>, default: "normal" },
    /** Narrow, icon-only rail. Use SidebarLink (or an svg and a span in each link). */
    collapsed: Boolean,
    toggleLabel: String,
  },
  emits: ["update:collapsed"],
  setup(props, { attrs, slots, emit }) {
    return () => {
      // v-model:collapsed (an update listener) adds the collapse toggle to the header.
      const toggle = "onUpdate:collapsed" in attrs
        ? h("button", {
            type: "button",
            class: sidebarToggleClass,
            "aria-expanded": String(!props.collapsed),
            "aria-label": props.toggleLabel ?? (props.collapsed ? "Expand sidebar" : "Collapse sidebar"),
            innerHTML: sidebarToggleIcon,
            onClick: () => emit("update:collapsed", !props.collapsed),
          })
        : null;
      return h("aside", {
        ...attrs,
        class: ["lesx-sidebar", attrs.class],
        "data-variant": props.variant,
        "data-collapsed": props.collapsed || undefined,
        "aria-label": attrs["aria-label"] ?? "Sidebar",
      }, [
        slots.header || toggle ? h("header", { class: "lesx-sidebar-header" }, [slots.header?.(), toggle]) : null,
        h("div", { class: "lesx-sidebar-content" }, slots.default?.()),
        slots.footer ? h("footer", { class: "lesx-sidebar-footer" }, slots.footer()) : null,
      ]);
    };
  },
});

/** A sidebar link: icon (the icon slot) and label, with the label as a tooltip while the sidebar is collapsed. */
export const SidebarLink = defineComponent({
  name: "LesxSidebarLink",
  inheritAttrs: false,
  props: { label: { type: String, required: true } },
  setup(props, { attrs, slots }) {
    return () =>
      h(Tooltip as never, null, () => [
        h(TooltipTrigger as never, null, {
          render: ({ props: trigger }: { props: Record<string, unknown> }) => h("a", { ...attrs, ...trigger }, [slots.icon?.(), h("span", props.label)]),
        }),
        h(TooltipContent as never, { class: sidebarTooltipClass, side: "right", sideOffset: 8 }, () => props.label),
      ]);
  },
});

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

for (const component of [Badge, Card, Header, Nav, Skeleton]) {
  component.inheritAttrs = false;
}
