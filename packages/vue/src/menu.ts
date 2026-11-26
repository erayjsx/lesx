import type { MenuItemAppearance } from "@lesx/core";
import { MenuItem as Primitive } from "@ui-sdk/vue/menu";
import { h, type FunctionalComponent } from "vue";

export * from "@ui-sdk/vue/menu";

export type LesxMenuItemProps = InstanceType<typeof Primitive>["$props"] &
  MenuItemAppearance & {
    "data-tone"?: MenuItemAppearance["tone"];
  };

export const MenuItem: FunctionalComponent<LesxMenuItemProps> = (
  { tone, "data-tone": dataTone, ...props },
  { slots },
) => {
  const resolvedTone = tone ?? dataTone;
  return h(
    Primitive,
    {
      ...props,
      "data-tone":
        resolvedTone && resolvedTone !== "default" ? resolvedTone : undefined,
    },
    slots,
  );
};

MenuItem.inheritAttrs = false;
