import { commandFooter, commandSearchIcon } from "@lesx/styles";
import { Command, CommandEmpty, CommandInput, CommandList } from "@ui-sdk/vue/command";
import { DialogBackdrop, DialogClose, DialogContent, DialogTitle } from "@ui-sdk/vue/dialog";
import { defineComponent, h } from "vue";

export { Dialog as CommandMenu, DialogTrigger as CommandMenuTrigger } from "./dialog.js";
export * from "./command.js";
export * from "./dialog.js";

/** The command panel: search field, results and keyboard hints. Put CommandGroup and CommandItem inside. */
export const CommandMenuContent = defineComponent({
  name: "LesxCommandMenuContent",
  inheritAttrs: false,
  props: {
    placeholder: { type: String, default: "What are you searching for?" },
    /** Names the dialog and the search field for screen readers. */
    label: { type: String, default: "Commands" },
    empty: { type: String, default: "No results found." },
    /** Show the keyboard hints under the list. */
    footer: { type: Boolean, default: true },
  },
  emits: ["action"],
  setup(props, { attrs, slots, emit }) {
    return () => [
      h(DialogBackdrop as never, { class: "lesx-dialog-backdrop" }),
      h(DialogContent as never, { "initial-focus": ".lesx-command-input", ...attrs, class: "lesx-dialog lesx-command-panel" }, () => [
        h(DialogTitle as never, { class: "lesx-command-sr-only" }, () => props.label),
        h(Command as never, { class: "lesx-command", onAction: (value: string) => emit("action", value) }, () => [
          h("div", { class: "lesx-command-heading" }, [
            h("span", { class: "lesx-command-search-icon", innerHTML: commandSearchIcon }),
            h(CommandInput as never, { class: "lesx-command-input", placeholder: props.placeholder, "aria-label": props.label }),
            h(DialogClose as never, { class: "lesx-kbd", "aria-label": "Close" }, () => "esc"),
          ]),
          h(CommandEmpty as never, { class: "lesx-command-empty" }, () => props.empty),
          h(CommandList as never, { class: "lesx-command-list" }, slots),
          props.footer ? h("div", { class: "lesx-command-footer", "aria-hidden": "true", innerHTML: commandFooter }) : null,
        ]),
      ]),
    ];
  },
});
