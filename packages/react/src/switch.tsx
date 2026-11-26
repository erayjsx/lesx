"use client";

import type { SwitchAppearance } from "@lesx/core";
import { Switch as Primitive } from "@ui-sdk/react/switch";
import type { ComponentProps } from "react";

export * from "@ui-sdk/react/switch";

export type SwitchProps = ComponentProps<typeof Primitive> &
  SwitchAppearance & {
    "data-size"?: SwitchAppearance["size"];
  };

export function Switch({
  size,
  "data-size": dataSize,
  className,
  ...props
}: SwitchProps) {
  const resolvedSize = size ?? dataSize;
  return (
    <Primitive
      {...props}
      data-size={resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined}
      className={
        typeof className === "function"
          ? (state) => {
              const extra = className(state);
              return extra ? `lesx-switch-track ${extra}` : "lesx-switch-track";
            }
          : className
            ? `lesx-switch-track ${className}`
            : "lesx-switch-track"
      }
    />
  );
}
