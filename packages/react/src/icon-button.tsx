"use client";

import { Button, type ButtonProps } from "./button.js";

export type IconButtonProps = ButtonProps & { "aria-label": string };

export function IconButton({ className, ...props }: IconButtonProps) {
  return (
    <Button
      {...props}
      className={
        typeof className === "function"
          ? (state) => `lesx-icon-button ${className(state) ?? ""}`
          : `lesx-icon-button ${className ?? ""}`
      }
    />
  );
}
