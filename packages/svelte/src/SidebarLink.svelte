<script lang="ts">
  import { sidebarTooltipClass } from "@lesx/styles";
  import { Tooltip, TooltipContent, TooltipTrigger } from "@ui-sdk/svelte/tooltip";
  import type { Snippet } from "svelte";
  import type { HTMLAnchorAttributes } from "svelte/elements";

  let { label, icon, ...props }: Omit<HTMLAnchorAttributes, "children"> & { label: string; icon?: Snippet } = $props();
</script>

<!-- A sidebar link: icon and label, with the label as a tooltip while the sidebar is collapsed. -->
<Tooltip>
  <TooltipTrigger>
    {#snippet render({ props: trigger })}
      <a {...props} {...trigger}>{@render icon?.()}<span>{label}</span></a>
    {/snippet}
  </TooltipTrigger>
  <TooltipContent class={sidebarTooltipClass} side="right" sideOffset={8}>{label}</TooltipContent>
</Tooltip>
