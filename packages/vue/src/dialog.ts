import { dialogCloseClass, dialogCloseIcon, watchDialogOrigins } from "@lesx/styles";
import { DialogClose, DialogContent as Content } from "@ui-sdk/vue/dialog";
import { defineComponent, h } from "vue";

export * from "@ui-sdk/vue/dialog";

export const DialogContent = defineComponent({
  name: "LesxDialogContent",
  inheritAttrs: false,
  props: {
    /** Show the X button in the corner. */
    closeButton: { type: Boolean, default: true },
    closeLabel: { type: String, default: "Close" },
    /** "media": put an image and the title in a <header> for a cover with the copy laid over it. */
    variant: String as () => "default" | "media",
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(Content as any, { ...attrs, "data-variant": props.variant }, {
        ...slots,
        default: (scope: unknown) => [
          slots.default?.(scope),
          props.closeButton &&
            h(DialogClose as any, {
              class: dialogCloseClass,
              "aria-label": props.closeLabel,
              innerHTML: dialogCloseIcon,
            }),
        ],
      });
  },
});

// Dialogs grow out of the click (or focused control) that opened them.
watchDialogOrigins();
