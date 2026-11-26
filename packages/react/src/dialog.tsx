"use client";

import { dialogCloseClass, dialogCloseIcon, watchDialogOrigins } from "@lesx/styles";
import { DialogClose, DialogContent as Content } from "@ui-sdk/react/dialog";
import type { ComponentProps } from "react";

export * from "@ui-sdk/react/dialog";

export type DialogContentProps = ComponentProps<typeof Content> & {
  /** Show the X button in the corner. */
  closeButton?: boolean;
  closeLabel?: string;
  /** "media": put an image and the title in a <header> for a cover with the copy laid over it. */
  variant?: "default" | "media";
};

export function DialogContent({
  closeButton = true,
  closeLabel = "Close",
  variant,
  children,
  ...props
}: DialogContentProps) {
  const close = closeButton && (
    <DialogClose
      className={dialogCloseClass}
      aria-label={closeLabel}
      dangerouslySetInnerHTML={{ __html: dialogCloseIcon }}
    />
  );
  return (
    <Content {...props} data-variant={variant}>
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

// Dialogs grow out of the click (or focused control) that opened them.
watchDialogOrigins();
