import type { PaginationAppearance } from "@lesx/core";
import { Pagination as Primitive } from "@ui-sdk/vue/pagination";
import { h, type FunctionalComponent } from "vue";

export * from "@ui-sdk/vue/pagination";

export type PaginationProps = InstanceType<typeof Primitive>["$props"] &
  PaginationAppearance & {
    "data-size"?: PaginationAppearance["size"];
    "data-variant"?: PaginationAppearance["variant"];
  };

export const Pagination: FunctionalComponent<PaginationProps> = (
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
      class: ["lesx-pagination-root", props.class],
    },
    slots,
  );
};

Pagination.inheritAttrs = false;
