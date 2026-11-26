<script lang="ts">
  import { dialogCloseClass, dialogCloseIcon } from "@lesx/styles";
  import { DialogClose, DialogContent as Content } from "@ui-sdk/svelte/dialog";
  import type { ComponentProps } from "svelte";

  let {
    closeButton = true,
    closeLabel = "Close",
    variant,
    children,
    ...props
  }: ComponentProps<typeof Content> & { closeButton?: boolean; closeLabel?: string; variant?: "default" | "media" } = $props();
</script>

<Content {...props} data-variant={variant}>
  {@render children?.()}
  {#if closeButton}
    <DialogClose class={dialogCloseClass} aria-label={closeLabel}>{@html dialogCloseIcon}</DialogClose>
  {/if}
</Content>
