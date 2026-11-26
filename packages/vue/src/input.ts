import type { InputAppearance } from "@lesx/core";
import {
  Input as Primitive,
  InputGroup as PrimitiveGroup,
} from "@ui-sdk/vue/input";
import { h, type FunctionalComponent } from "vue";

export * from "@ui-sdk/vue/input";

export type LesxInputProps = Omit<
  InstanceType<typeof Primitive>["$props"],
  "size"
> &
  InputAppearance & {
    "data-size"?: InputAppearance["size"];
    "data-variant"?: InputAppearance["variant"];
    "data-invalid"?: string;
  };

export const Input: FunctionalComponent<LesxInputProps> = (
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
        resolvedVariant && resolvedVariant !== "outline"
          ? resolvedVariant
          : undefined,
      "data-invalid": invalid ? "" : dataInvalid,
      "aria-invalid": invalid ? true : ariaInvalid,
      class: ["lesx-input", props.class],
    },
    slots,
  );
};

Input.inheritAttrs = false;

export type InputGroupProps = InstanceType<typeof PrimitiveGroup>["$props"] &
  Pick<InputAppearance, "size" | "variant"> & {
    "data-size"?: InputAppearance["size"];
    "data-variant"?: InputAppearance["variant"];
  };

export const InputGroup: FunctionalComponent<InputGroupProps> = (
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
    PrimitiveGroup,
    {
      ...props,
      "data-size":
        resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined,
      "data-variant":
        resolvedVariant && resolvedVariant !== "outline"
          ? resolvedVariant
          : undefined,
      class: ["lesx-input-group", props.class],
    },
    slots,
  );
};

InputGroup.inheritAttrs = false;
