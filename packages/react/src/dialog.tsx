"use client";

import type { ControlSize } from "@lesx/core";
import { dialogCloseClass, dialogCloseIcon, watchDialogOrigins } from "@lesx/styles";
import { DialogClose, DialogContent as Content } from "@ui-sdk/react/dialog";
import { useEffect, type ComponentProps } from "react";

export * from "@ui-sdk/react/dialog";

export type DialogContentProps = ComponentProps<typeof Content> & {
  /** Show the X button in the corner. */
  closeButton?: boolean;
  closeLabel?: string;
  /** "media": put an image and the title in a <header> for a cover with the copy laid over it. */
  variant?: "default" | "media";
  size?: ControlSize;
  "data-size"?: ControlSize;
};

export function DialogContent({
  closeButton = true,
  closeLabel = "Close",
  variant,
  size,
  "data-size": dataSize,
  children,
  ...props
}: DialogContentProps) {
  const resolvedSize = size ?? dataSize;
  useEffect(() => {
    watchDialogOrigins();
  }, []);
  const close = closeButton && (
    <DialogClose
      className={dialogCloseClass}
      aria-label={closeLabel}
      dangerouslySetInnerHTML={{ __html: dialogCloseIcon }}
    />
  );
  return (
    <Content
      {...props}
      data-variant={variant}
      data-size={resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined}
    >
      {typeof children === "function"
        ? (state) => (
            <>
              {children(state)}
              {close}
            </>
          )
        : (
            <>
              {children}
              {close}
            </>
          )}
    </Content>
  );
}
