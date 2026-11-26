"use client";

import { dialogCloseIcon, toastActionClass, toastCancelClass, toastCloseClass } from "@lesx/styles";
import { Toast, ToastAction, ToastClose, ToastDescription, ToastRegion, ToastTitle } from "@ui-sdk/react/toast";
import type { ComponentProps } from "react";

export * from "@ui-sdk/react/toast";

/** The styled toast stack. Place it once near the app root, then call `toast()` from anywhere. */
export function Toaster({ closeLabel = "Dismiss notification", ...props }: Omit<ComponentProps<typeof ToastRegion>, "children"> & { closeLabel?: string }) {
  return (
    <ToastRegion aria-label="Notifications" {...props} className="lesx-toast-stack">
      {(item) => (
        <Toast className="lesx-toast">
          <div className="lesx-toast-body">
            <ToastTitle />
            <ToastDescription />
            {(item.action || item.cancel) && (
              <div className="lesx-toast-actions">
                {item.cancel && <ToastClose className={toastCancelClass} action={item.cancel.onCancel}>{item.cancel.label}</ToastClose>}
                {item.action && <ToastAction className={toastActionClass} />}
              </div>
            )}
          </div>
          <ToastClose className={toastCloseClass} aria-label={closeLabel} dangerouslySetInnerHTML={{ __html: dialogCloseIcon }} />
        </Toast>
      )}
    </ToastRegion>
  );
}
