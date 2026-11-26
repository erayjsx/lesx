"use client";

import type { RadioGroupAppearance } from "@lesx/core";
import { RadioGroup as Primitive } from "@ui-sdk/react/radio";
import type { ComponentProps } from "react";

export * from "@ui-sdk/react/radio";

export type RadioGroupProps<T extends string = string> = ComponentProps<
  typeof Primitive<T>
> &
  RadioGroupAppearance & {
    "data-size"?: RadioGroupAppearance["size"];
    "data-variant"?: RadioGroupAppearance["variant"];
    "data-invalid"?: string;
  };

export function RadioGroup<T extends string = string>({
  size,
  variant,
  invalid,
  "data-size": dataSize,
  "data-variant": dataVariant,
  "data-invalid": dataInvalid,
  "aria-invalid": ariaInvalid,
  className,
  ...props
}: RadioGroupProps<T>) {
  const resolvedSize = size ?? dataSize;
  const resolvedVariant = variant ?? dataVariant;
  return (
    <Primitive<T>
      {...props}
      data-size={resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined}
      data-variant={
        resolvedVariant && resolvedVariant !== "default"
          ? resolvedVariant
          : undefined
      }
      data-invalid={invalid ? "" : dataInvalid}
      aria-invalid={invalid ? true : ariaInvalid}
      className={
        typeof className === "function"
          ? (state) => {
              const extra = className(state);
              return extra ? `lesx-radio-group ${extra}` : "lesx-radio-group";
            }
          : className
            ? `lesx-radio-group ${className}`
            : "lesx-radio-group"
      }
    />
  );
}
