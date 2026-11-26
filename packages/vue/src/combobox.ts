import type { ComboboxInputAppearance } from "@lesx/core";
import { ComboboxInput as Primitive } from "@ui-sdk/vue/combobox";
import { h, type FunctionalComponent } from "vue";

export * from "@ui-sdk/vue/combobox";

export type LesxComboboxInputProps = Omit<
  InstanceType<typeof Primitive>["$props"],
  "size"
> &
  ComboboxInputAppearance & {
    "data-size"?: ComboboxInputAppearance["size"];
    "data-invalid"?: string;
  };

export const ComboboxInput: FunctionalComponent<LesxComboboxInputProps> = (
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
      class: ["lesx-combobox-input", props.class],
    },
    slots,
  );
};

ComboboxInput.inheritAttrs = false;
