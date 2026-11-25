<script lang="ts">
  import { dialogCloseClass, dialogCloseIcon } from "@lesx/styles";
  import { DialogClose, DialogContent as Content } from "@ui-sdk/svelte/dialog";
  import type { ComponentProps } from "svelte";

  let {
    closeButton = true,
    closeLabel = "Close",
    children,
    ...props
  }: ComponentProps<typeof Content> & { closeButton?: boolean; closeLabel?: string } = $props();
</script>

<Content {...props}>
  {@render children?.()}
  {#if closeButton}
    <DialogClose class={dialogCloseClass} aria-label={closeLabel}>{@html dialogCloseIcon}</DialogClose>
  {/if}
</Content>
