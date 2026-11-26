"use client";

import { commandFooter, commandSearchIcon } from "@lesx/styles";
import { Command, CommandEmpty, CommandInput, CommandList } from "@ui-sdk/react/command";
import { DialogBackdrop, DialogClose, DialogContent, DialogTitle } from "@ui-sdk/react/dialog";
import type { ComponentProps, ReactNode } from "react";

export { Dialog as CommandMenu, DialogTrigger as CommandMenuTrigger } from "./dialog.js";
export * from "./command.js";
export * from "./dialog.js";

export type CommandMenuContentProps = Omit<ComponentProps<typeof DialogContent>, "children"> & {
  placeholder?: string;
  /** Names the dialog and the search field for screen readers. */
  label?: string;
  empty?: string;
  /** Show the keyboard hints under the list. */
  footer?: boolean;
  onAction?: ComponentProps<typeof Command>["onAction"];
  children?: ReactNode;
};

/** The command panel: search field, results and keyboard hints. Put CommandGroup and CommandItem inside. */
export function CommandMenuContent({ placeholder = "What are you searching for?", label = "Commands", empty = "No results found.", footer = true, onAction, children, ...props }: CommandMenuContentProps) {
  return (
    <>
      <DialogBackdrop className="lesx-dialog-backdrop" />
      <DialogContent initialFocus=".lesx-command-input" {...props} className="lesx-dialog lesx-command-panel">
        <DialogTitle className="lesx-command-sr-only">{label}</DialogTitle>
        <Command className="lesx-command" onAction={onAction}>
          <div className="lesx-command-heading">
            <span className="lesx-command-search-icon" dangerouslySetInnerHTML={{ __html: commandSearchIcon }} />
            <CommandInput className="lesx-command-input" placeholder={placeholder} aria-label={label} />
            <DialogClose className="lesx-kbd" aria-label="Close">esc</DialogClose>
          </div>
          <CommandEmpty className="lesx-command-empty">{empty}</CommandEmpty>
          <CommandList className="lesx-command-list">{children}</CommandList>
          {footer && <div className="lesx-command-footer" aria-hidden="true" dangerouslySetInnerHTML={{ __html: commandFooter }} />}
        </Command>
      </DialogContent>
    </>
  );
}
