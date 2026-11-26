"use client";

import type { PaginationAppearance } from "@lesx/core";
import { Pagination as Primitive } from "@ui-sdk/react/pagination";
import type { ComponentProps } from "react";

export * from "@ui-sdk/react/pagination";

export type PaginationProps = ComponentProps<typeof Primitive> &
  PaginationAppearance & {
    "data-size"?: PaginationAppearance["size"];
    "data-variant"?: PaginationAppearance["variant"];
  };

export function Pagination({
  size,
  variant,
  "data-size": dataSize,
  "data-variant": dataVariant,
  className,
  ...props
}: PaginationProps) {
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
              return extra
                ? `lesx-pagination-root ${extra}`
                : "lesx-pagination-root";
            }
          : className
            ? `lesx-pagination-root ${className}`
            : "lesx-pagination-root"
      }
    />
  );
}
