import type { AccordionAppearance } from "@lesx/core";
import { Accordion as Primitive } from "@ui-sdk/vue/accordion";
import { h, type FunctionalComponent } from "vue";

export * from "@ui-sdk/vue/accordion";

export type AccordionProps = InstanceType<typeof Primitive>["$props"] &
  AccordionAppearance & {
    "data-size"?: AccordionAppearance["size"];
    "data-variant"?: AccordionAppearance["variant"];
  };

export const Accordion: FunctionalComponent<AccordionProps> = (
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
        resolvedVariant && resolvedVariant !== "bordered"
          ? resolvedVariant
          : undefined,
      class: ["lesx-accordion", props.class],
    },
    slots,
  );
};

Accordion.inheritAttrs = false;
