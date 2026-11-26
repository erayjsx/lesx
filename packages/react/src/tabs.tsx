"use client";

import type { TabsSize } from "@lesx/core";
import { Tabs as Primitive } from "@ui-sdk/react/tabs";
import type { ComponentProps } from "react";

export * from "@ui-sdk/react/tabs";

export type TabsProps<
  Value extends string = string,
  Payload = unknown,
> = ComponentProps<typeof Primitive<Value, Payload>> & {
  size?: TabsSize;
  "data-size"?: TabsSize;
  /** "bottom" turns the tabs into a mobile bottom bar; put the list after the panels. */
  placement?: "top" | "bottom";
  /** Bottom tabs only: "pill" (icons in a rounded bar) or "normal" (full width, with labels). */
  variant?: "pill" | "normal";
};

export function Tabs<Value extends string = string, Payload = unknown>({
  size,
  "data-size": dataSize,
  placement,
  variant,
  className,
  ...props
}: TabsProps<Value, Payload>) {
  return (
    <Primitive<Value, Payload>
      {...props}
      data-placement={placement}
      data-variant={variant}
      data-size={size ?? dataSize ?? "md"}
      className={
        typeof className === "function"
          ? (state) => `lesx-tabs ${className(state) ?? ""}`
          : `lesx-tabs ${className ?? ""}`
      }
    />
  );
}
