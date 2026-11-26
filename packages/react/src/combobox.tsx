"use client";

import type { ComboboxInputAppearance } from "@lesx/core";
import { ComboboxInput as Primitive } from "@ui-sdk/react/combobox";
import type { ComponentProps } from "react";

export * from "@ui-sdk/react/combobox";

export type LesxComboboxInputProps = Omit<
  ComponentProps<typeof Primitive>,
  "size"
> &
  ComboboxInputAppearance & {
    "data-size"?: ComboboxInputAppearance["size"];
    "data-invalid"?: string;
  };

export function ComboboxInput({
  size,
  invalid,
  "data-size": dataSize,
  "data-invalid": dataInvalid,
  "aria-invalid": ariaInvalid,
  className,
  ...props
}: LesxComboboxInputProps) {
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
                ? `lesx-combobox-input ${extra}`
                : "lesx-combobox-input";
            }
          : className
            ? `lesx-combobox-input ${className}`
            : "lesx-combobox-input"
      }
    />
  );
}
