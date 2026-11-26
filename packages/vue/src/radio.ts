import type { RadioGroupAppearance } from "@lesx/core";
import { RadioGroup as Primitive } from "@ui-sdk/vue/radio";
import { h, type FunctionalComponent } from "vue";

export * from "@ui-sdk/vue/radio";

export type RadioGroupProps = InstanceType<typeof Primitive>["$props"] &
  RadioGroupAppearance & {
    "data-size"?: RadioGroupAppearance["size"];
    "data-variant"?: RadioGroupAppearance["variant"];
    "data-invalid"?: string;
  };

export const RadioGroup: FunctionalComponent<RadioGroupProps> = (
  {
    size,
    variant,
    invalid,
    "data-size": dataSize,
    "data-variant": dataVariant,
    "data-invalid": dataInvalid,
    "aria-invalid": ariaInvalid,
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
      "data-invalid": invalid ? "" : dataInvalid,
      "aria-invalid": invalid ? true : ariaInvalid,
      class: ["lesx-radio-group", props.class],
    },
    slots,
  );
};

RadioGroup.inheritAttrs = false;
