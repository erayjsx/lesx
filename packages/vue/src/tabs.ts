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
  /** "bottom" turns the tabs into a mobile bottom bar; put the list after the panels. */
  placement?: "top" | "bottom";
  /** Bottom tabs only: "pill" (icons in a rounded bar) or "normal" (full width, with labels). */
  variant?: "pill" | "normal";
};

export function Tabs<Value extends string = string, Payload = unknown>(
  { size, "data-size": dataSize, placement, variant, ...props }: TabsProps<Value, Payload>,
  { slots }: SetupContext,
) {
  return h(
    Primitive<Value, Payload>,
    {
      ...props,
      "data-size": size ?? dataSize ?? "md",
      "data-placement": placement,
      "data-variant": variant,
      class: ["lesx-tabs", props.class],
    },
    slots,
  );
}

Tabs.inheritAttrs = false;
