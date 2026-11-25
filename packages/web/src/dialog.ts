import { watchDialogOrigins } from "@lesx/styles";
export * from "@ui-sdk/web/dialog";

// Dialogs grow out of the click (or focused control) that opened them.
watchDialogOrigins();
