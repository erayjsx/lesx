import type { TabsSize } from "@lesx/core";
import { Tabs as Primitive } from "@ui-sdk/vue/tabs";
import { h, type SetupContext } from "vue";

export * from "@ui-sdk/vue/tabs";

export type TabsProps<
  Value extends string = string,
  Payload = unknown,
> = InstanceType<typeof Primitive<Value, Payload>>["$props"] & {
  size?: TabsSize;
  "data-size"?: TabsSize;
};

export function Tabs<Value extends string = string, Payload = unknown>(
  { size, "data-size": dataSize, ...props }: TabsProps<Value, Payload>,
  { slots }: SetupContext,
) {
  return h(
    Primitive<Value, Payload>,
    {
      ...props,
      "data-size": size ?? dataSize ?? "md",
      class: ["lesx-tabs", props.class],
    },
    slots,
  );
}

Tabs.inheritAttrs = false;
