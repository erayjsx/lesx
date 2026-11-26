import type { TooltipContentAppearance } from "@lesx/core";
import { TooltipContent as Primitive } from "@ui-sdk/vue/tooltip";
import { h, type FunctionalComponent } from "vue";

export * from "@ui-sdk/vue/tooltip";

export type LesxTooltipContentProps = InstanceType<typeof Primitive>["$props"] &
  TooltipContentAppearance & {
    "data-size"?: TooltipContentAppearance["size"];
    "data-variant"?: TooltipContentAppearance["variant"];
  };

export const TooltipContent: FunctionalComponent<LesxTooltipContentProps> = (
  {
    size,
    variant,
    "data-size": dataSize,
    "data-variant": dataVariant,
    ...props
  },
  { slots },
) => {
  const resolvedSize = size ?? dataSize;
  const resolvedVariant = variant ?? dataVariant;
  return h(
    Primitive,
    {
      ...props,
      "data-size":
        resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined,
      "data-variant":
        resolvedVariant && resolvedVariant !== "default"
          ? resolvedVariant
          : undefined,
      class: ["lesx-tooltip", props.class],
    },
    slots,
  );
};

TooltipContent.inheritAttrs = false;
