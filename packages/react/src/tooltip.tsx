"use client";

import type { TooltipContentAppearance } from "@lesx/core";
import { TooltipContent as Primitive } from "@ui-sdk/react/tooltip";
import type { ComponentProps } from "react";

export * from "@ui-sdk/react/tooltip";

export type LesxTooltipContentProps = ComponentProps<typeof Primitive> &
  TooltipContentAppearance & {
    "data-size"?: TooltipContentAppearance["size"];
    "data-variant"?: TooltipContentAppearance["variant"];
  };

export function TooltipContent({
  size,
  variant,
  "data-size": dataSize,
  "data-variant": dataVariant,
  className,
  ...props
}: LesxTooltipContentProps) {
  const resolvedSize = size ?? dataSize;
  const resolvedVariant = variant ?? dataVariant;
  return (
    <Primitive
      {...props}
      data-size={resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined}
      data-variant={
        resolvedVariant && resolvedVariant !== "default"
          ? resolvedVariant
          : undefined
      }
      className={
        typeof className === "function"
          ? (state) => {
              const extra = className(state);
              return extra ? `lesx-tooltip ${extra}` : "lesx-tooltip";
            }
          : className
            ? `lesx-tooltip ${className}`
            : "lesx-tooltip"
      }
    />
  );
}
