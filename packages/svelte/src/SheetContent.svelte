<script lang="ts">
  import { DrawerBackdrop, DrawerContent, DrawerHandle } from "@ui-sdk/svelte/drawer";
  import type { ComponentProps } from "svelte";

  let { resizable = false, handleLabel = "Resize sheet", backdrop, children: content, ...props }: ComponentProps<typeof DrawerContent> & { resizable?: boolean; handleLabel?: string; backdrop?: "normal" | "blur" } = $props();
</script>

<DrawerBackdrop data-lesx-sheet="" data-backdrop={backdrop} />
<DrawerContent {...props} data-lesx-sheet="">
  {#snippet children(state)}
    {#if resizable}<DrawerHandle aria-label={handleLabel} />{/if}
    {@render content?.(state)}
  {/snippet}
</DrawerContent>
