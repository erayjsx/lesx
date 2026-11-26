"use client";

import type { SelectTriggerAppearance } from "@lesx/core";
import { SelectTrigger as Primitive } from "@ui-sdk/react/select";
import type { ComponentProps } from "react";

export * from "@ui-sdk/react/select";

export type LesxSelectTriggerProps = ComponentProps<typeof Primitive> &
  SelectTriggerAppearance & {
    "data-size"?: SelectTriggerAppearance["size"];
    "data-invalid"?: string;
  };

export function SelectTrigger({
  size,
  invalid,
  "data-size": dataSize,
  "data-invalid": dataInvalid,
  "aria-invalid": ariaInvalid,
  className,
  ...props
}: LesxSelectTriggerProps) {
  const resolvedSize = size ?? dataSize;
  return (
    <Primitive
      {...props}
      data-size={resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined}
      data-invalid={invalid ? "" : dataInvalid}
      aria-invalid={invalid ? true : ariaInvalid}
      className={
        typeof className === "function"
          ? (state) => {
              const extra = className(state);
              return extra
                ? `lesx-select-trigger ${extra}`
                : "lesx-select-trigger";
            }
          : className
            ? `lesx-select-trigger ${className}`
            : "lesx-select-trigger"
      }
    />
  );
}
