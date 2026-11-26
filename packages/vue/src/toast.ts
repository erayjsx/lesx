import { dialogCloseIcon, toastActionClass, toastCancelClass, toastCloseClass } from "@lesx/styles";
import { Toast, ToastAction, ToastClose, ToastDescription, ToastRegion, ToastTitle } from "@ui-sdk/vue/toast";
import { defineComponent, h } from "vue";

export * from "@ui-sdk/vue/toast";

type Item = { action?: unknown; cancel?: { label: string; onCancel?: () => void } };

/** The styled toast stack. Place it once near the app root, then call `toast()` from anywhere. */
export const Toaster = defineComponent({
  name: "LesxToaster",
  inheritAttrs: false,
  props: { closeLabel: { type: String, default: "Dismiss notification" } },
  setup(props, { attrs }) {
    return () =>
      h(ToastRegion as never, { "aria-label": "Notifications", ...attrs, class: "lesx-toast-stack" }, {
        default: ({ toast: item }: { toast: Item }) =>
          h(Toast as never, { class: "lesx-toast" }, () => [
            h("div", { class: "lesx-toast-body" }, [
              h(ToastTitle as never),
              h(ToastDescription as never),
              item.action || item.cancel
                ? h("div", { class: "lesx-toast-actions" }, [
                  item.cancel ? h(ToastClose as never, { class: toastCancelClass, action: item.cancel.onCancel }, () => item.cancel!.label) : null,
                  item.action ? h(ToastAction as never, { class: toastActionClass }) : null,
                ])
                : null,
            ]),
            h(ToastClose as never, { class: toastCloseClass, "aria-label": props.closeLabel, innerHTML: dialogCloseIcon }),
          ]),
      });
  },
});
