import type { FieldAppearance } from "@lesx/core";
import { Field as Primitive } from "@ui-sdk/vue/field";
import { h, type FunctionalComponent } from "vue";

export * from "@ui-sdk/vue/field";

export type FieldProps = InstanceType<typeof Primitive>["$props"] &
  FieldAppearance & {
    "data-label"?: FieldAppearance["labelStyle"];
  };

export const Field: FunctionalComponent<FieldProps> = (
  { labelStyle, "data-label": dataLabel, ...props },
  { slots },
) => {
  const resolvedLabel = labelStyle ?? dataLabel;
  return h(
    Primitive,
    {
      ...props,
      "data-label":
        resolvedLabel && resolvedLabel !== "default" ? resolvedLabel : undefined,
      class: ["lesx-field", props.class],
    },
    slots,
  );
};

Field.inheritAttrs = false;
