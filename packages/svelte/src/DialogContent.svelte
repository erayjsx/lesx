<script lang="ts">
  import type { ControlSize } from "@lesx/core";
  import { dialogCloseClass, dialogCloseIcon, watchDialogOrigins } from "@lesx/styles";
  import { DialogClose, DialogContent as Content } from "@ui-sdk/svelte/dialog";
  import type { ComponentProps } from "svelte";

  $effect(() => {
    watchDialogOrigins();
  });

  let {
    closeButton = true,
    closeLabel = "Close",
    variant,
    size,
    "data-size": dataSize,
    children: content,
    ...props
  }: ComponentProps<typeof Content> & {
    closeButton?: boolean;
    closeLabel?: string;
    variant?: "default" | "media";
    size?: ControlSize;
    "data-size"?: ControlSize;
  } = $props();

  const resolvedSize = $derived(size ?? dataSize);
</script>

<Content
  {...props}
  data-variant={variant}
  data-size={resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined}
>
  {#snippet children(state)}
    {@render content?.(state)}
    {#if closeButton}
      <DialogClose class={dialogCloseClass} aria-label={closeLabel}>{@html dialogCloseIcon}</DialogClose>
    {/if}
  {/snippet}
</Content>
