import type { CheckboxAppearance } from "@lesx/core";
import { Checkbox as Primitive } from "@ui-sdk/vue/checkbox";
import { h, type FunctionalComponent } from "vue";

export * from "@ui-sdk/vue/checkbox";

export type CheckboxProps = InstanceType<typeof Primitive>["$props"] &
  CheckboxAppearance & {
    "data-size"?: CheckboxAppearance["size"];
    "data-invalid"?: string;
  };

export const Checkbox: FunctionalComponent<CheckboxProps> = (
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
      class: ["lesx-checkbox", props.class],
    },
    slots,
  );
};

Checkbox.inheritAttrs = false;
