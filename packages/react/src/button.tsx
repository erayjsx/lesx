"use client";

import type { ButtonAppearance } from "@lesx/core";
import { buttonClass } from "@lesx/styles";
import { Button as Primitive } from "@ui-sdk/react/button";
import type { ComponentProps } from "react";

export type ButtonProps = ComponentProps<typeof Primitive> & ButtonAppearance;

export function Button({ variant, size, className, ...props }: ButtonProps) {
  const appearance = { variant, size };
  return (
    <Primitive
      {...props}
      className={
        typeof className === "function"
          ? (state) => buttonClass(appearance, className(state))
          : buttonClass(appearance, className)
      }
    />
  );
}
