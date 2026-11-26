<script lang="ts">
  import { commandFooter, commandSearchIcon } from "@lesx/styles";
  import { Command, CommandEmpty, CommandInput, CommandList } from "@ui-sdk/svelte/command";
  import { DialogBackdrop, DialogClose, DialogContent, DialogTitle } from "@ui-sdk/svelte/dialog";
  import type { ComponentProps, Snippet } from "svelte";

  let {
    placeholder = "What are you searching for?",
    label = "Commands",
    empty = "No results found.",
    footer = true,
    onAction,
    children,
    ...props
  }: Omit<ComponentProps<typeof DialogContent>, "children"> & {
    placeholder?: string;
    label?: string;
    empty?: string;
    footer?: boolean;
    onAction?: ComponentProps<typeof Command>["onAction"];
    children?: Snippet;
  } = $props();
</script>

<DialogBackdrop class="lesx-dialog-backdrop" />
<DialogContent initialFocus=".lesx-command-input" {...props} class="lesx-dialog lesx-command-panel">
  <DialogTitle class="lesx-command-sr-only">{label}</DialogTitle>
  <Command class="lesx-command" {onAction}>
    <div class="lesx-command-heading">
      <span class="lesx-command-search-icon">{@html commandSearchIcon}</span>
      <CommandInput class="lesx-command-input" {placeholder} aria-label={label} />
      <DialogClose class="lesx-kbd" aria-label="Close">esc</DialogClose>
    </div>
    <CommandEmpty class="lesx-command-empty">{empty}</CommandEmpty>
    <CommandList class="lesx-command-list">{@render children?.()}</CommandList>
    {#if footer}
      <div class="lesx-command-footer" aria-hidden="true">{@html commandFooter}</div>
    {/if}
  </Command>
</DialogContent>
