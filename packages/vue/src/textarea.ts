import type { TextareaAppearance } from "@lesx/core";
import { Textarea as Primitive } from "@ui-sdk/vue/textarea";
import { h, type FunctionalComponent } from "vue";

export * from "@ui-sdk/vue/textarea";

export type LesxTextareaProps = InstanceType<typeof Primitive>["$props"] &
  TextareaAppearance & {
    "data-size"?: TextareaAppearance["size"];
    "data-variant"?: TextareaAppearance["variant"];
    "data-resize"?: TextareaAppearance["resize"];
    "data-invalid"?: string;
  };

export const Textarea: FunctionalComponent<LesxTextareaProps> = (
  {
    size,
    variant,
    resize,
    invalid,
    "data-size": dataSize,
    "data-variant": dataVariant,
    "data-resize": dataResize,
    "data-invalid": dataInvalid,
    "aria-invalid": ariaInvalid,
    ...props
  },
  { slots },
) => {
  const resolvedSize = size ?? dataSize;
  const resolvedVariant = variant ?? dataVariant;
  const resolvedResize = resize ?? dataResize;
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
      "data-resize": resolvedResize,
      "data-invalid": invalid ? "" : dataInvalid,
      "aria-invalid": invalid ? true : ariaInvalid,
      class: ["lesx-textarea", props.class],
    },
    slots,
  );
};

Textarea.inheritAttrs = false;
