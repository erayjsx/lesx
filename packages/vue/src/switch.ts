import type { SwitchAppearance } from "@lesx/core";
import { Switch as Primitive } from "@ui-sdk/vue/switch";
import { h, type FunctionalComponent } from "vue";

export * from "@ui-sdk/vue/switch";

export type SwitchProps = InstanceType<typeof Primitive>["$props"] &
  SwitchAppearance & {
    "data-size"?: SwitchAppearance["size"];
  };

export const Switch: FunctionalComponent<SwitchProps> = (
  { size, "data-size": dataSize, ...props },
  { slots },
) => {
  const resolvedSize = size ?? dataSize;
  return h(
    Primitive,
    {
      ...props,
      "data-size":
        resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined,
      class: ["lesx-switch-track", props.class],
    },
    slots,
  );
};

Switch.inheritAttrs = false;
