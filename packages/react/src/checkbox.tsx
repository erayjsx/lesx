"use client";

import type { CheckboxAppearance } from "@lesx/core";
import { Checkbox as Primitive } from "@ui-sdk/react/checkbox";
import type { ComponentProps } from "react";

export * from "@ui-sdk/react/checkbox";

export type CheckboxProps = ComponentProps<typeof Primitive> &
  CheckboxAppearance & {
    "data-size"?: CheckboxAppearance["size"];
    "data-invalid"?: string;
  };

export function Checkbox({
  size,
  invalid,
  "data-size": dataSize,
  "data-invalid": dataInvalid,
  "aria-invalid": ariaInvalid,
  className,
  ...props
}: CheckboxProps) {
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
              return extra ? `lesx-checkbox ${extra}` : "lesx-checkbox";
            }
          : className
            ? `lesx-checkbox ${className}`
            : "lesx-checkbox"
      }
    />
  );
}
