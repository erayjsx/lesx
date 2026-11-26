<script lang="ts">
  import { dialogCloseClass, dialogCloseIcon } from "@lesx/styles";
  import { DialogClose, DialogContent as Content } from "@ui-sdk/svelte/dialog";
  import type { ComponentProps } from "svelte";

  let {
    closeButton = true,
    closeLabel = "Close",
    variant,
    children: content,
    ...props
  }: ComponentProps<typeof Content> & { closeButton?: boolean; closeLabel?: string; variant?: "default" | "media" } = $props();
</script>

<Content {...props} data-variant={variant}>
  {#snippet children(state)}
    {@render content?.(state)}
    {#if closeButton}
      <DialogClose class={dialogCloseClass} aria-label={closeLabel}>{@html dialogCloseIcon}</DialogClose>
    {/if}
  {/snippet}
</Content>
