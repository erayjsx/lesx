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
};

export function Tabs<Value extends string = string, Payload = unknown>({
  size,
  "data-size": dataSize,
  className,
  ...props
}: TabsProps<Value, Payload>) {
  return (
    <Primitive<Value, Payload>
      {...props}
      data-size={size ?? dataSize ?? "md"}
      className={
        typeof className === "function"
          ? (state) => `lesx-tabs ${className(state) ?? ""}`
          : `lesx-tabs ${className ?? ""}`
      }
    />
  );
}
