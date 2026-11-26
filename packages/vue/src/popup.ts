import { dialogCloseIcon, popupCloseClass } from "@lesx/styles";
import { PopoverClose, PopoverContent } from "@ui-sdk/vue/popover";
import { defineComponent, h, type PropType } from "vue";

export { Popover as Popup } from "./popover.js";
export * from "./popover.js";

/** The popup panel: lay out an optional img, a header with the title and description, and a footer. */
export const PopupContent = defineComponent({
  name: "LesxPopupContent",
  inheritAttrs: false,
  props: {
    /** Where it opens: beside its trigger (default), above a sidebar footer, or pinned to a corner. */
    position: String as PropType<"sidebar-footer" | "content-left" | "content-right">,
    /** Show the X button in the corner. */
    closeButton: { type: Boolean, default: true },
    closeLabel: { type: String, default: "Close" },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        PopoverContent as never,
        {
          ...attrs,
          class: ["lesx-popup-content", attrs.class],
          "data-position": props.position,
          inline: attrs.inline ?? (props.position ? true : undefined),
        },
        {
          ...slots,
          default: (scope: unknown) => [
            props.closeButton && h(PopoverClose as never, { class: popupCloseClass, "aria-label": props.closeLabel, innerHTML: dialogCloseIcon }),
            slots.default?.(scope),
          ],
        },
      );
  },
});
