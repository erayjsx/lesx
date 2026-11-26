import type { SelectTriggerAppearance } from "@lesx/core";
import { SelectTrigger as Primitive } from "@ui-sdk/vue/select";
import { h, type FunctionalComponent } from "vue";

export * from "@ui-sdk/vue/select";

export type LesxSelectTriggerProps = InstanceType<typeof Primitive>["$props"] &
  SelectTriggerAppearance & {
    "data-size"?: SelectTriggerAppearance["size"];
    "data-invalid"?: string;
  };

export const SelectTrigger: FunctionalComponent<LesxSelectTriggerProps> = (
  {
    size,
    invalid,
    "data-size": dataSize,
    "data-invalid": dataInvalid,
    "aria-invalid": ariaInvalid,
    ...props
  },
  { slots },
) => {
  const resolvedSize = size ?? dataSize;
  return h(
    Primitive,
    {
      ...props,
      "data-size":
        resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined,
      "data-invalid": invalid ? "" : dataInvalid,
      "aria-invalid": invalid ? true : ariaInvalid,
      class: ["lesx-select-trigger", props.class],
    },
    slots,
  );
};

SelectTrigger.inheritAttrs = false;
