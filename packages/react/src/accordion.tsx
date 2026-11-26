"use client";

import type { AccordionAppearance } from "@lesx/core";
import { Accordion as Primitive } from "@ui-sdk/react/accordion";
import type { ComponentProps } from "react";

export * from "@ui-sdk/react/accordion";

export type AccordionProps = ComponentProps<typeof Primitive> &
  AccordionAppearance & {
    "data-size"?: AccordionAppearance["size"];
    "data-variant"?: AccordionAppearance["variant"];
  };

export function Accordion({
  size,
  variant,
  "data-size": dataSize,
  "data-variant": dataVariant,
  className,
  ...props
}: AccordionProps) {
  const resolvedSize = size ?? dataSize;
  const resolvedVariant = variant ?? dataVariant;
  return (
    <Primitive
      {...props}
      data-size={resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined}
      data-variant={
        resolvedVariant && resolvedVariant !== "bordered"
          ? resolvedVariant
          : undefined
      }
      className={
        typeof className === "function"
          ? (state) => {
              const extra = className(state);
              return extra ? `lesx-accordion ${extra}` : "lesx-accordion";
            }
          : className
            ? `lesx-accordion ${className}`
            : "lesx-accordion"
      }
    />
  );
}
