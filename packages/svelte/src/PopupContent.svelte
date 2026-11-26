<script lang="ts">
  import { dialogCloseIcon, popupCloseClass } from "@lesx/styles";
  import { PopoverClose, PopoverContent } from "@ui-sdk/svelte/popover";
  import type { ComponentProps } from "svelte";

  let {
    position,
    closeButton = true,
    closeLabel = "Close",
    inline,
    class: className,
    children: content,
    ...props
  }: ComponentProps<typeof PopoverContent> & {
    position?: "sidebar-footer" | "content-left" | "content-right";
    closeButton?: boolean;
    closeLabel?: string;
  } = $props();
</script>

<PopoverContent {...props} inline={inline ?? (position ? true : undefined)} data-position={position} class={["lesx-popup-content", className]}>
  {#snippet children(state)}
    {#if closeButton}
      <PopoverClose class={popupCloseClass} aria-label={closeLabel}>{@html dialogCloseIcon}</PopoverClose>
    {/if}
    {@render content?.(state)}
  {/snippet}
</PopoverContent>
