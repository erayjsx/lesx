import { watchDialogOrigins } from "@lesx/styles";
export * from "@ui-sdk/svelte/dialog";
export { default as DialogContent } from "./DialogContent.svelte";

// Dialogs grow out of the click (or focused control) that opened them.
watchDialogOrigins();
