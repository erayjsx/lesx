<script lang="ts">
  import type { BadgeOptions } from "@lesx/core";
  import type { HTMLAttributes } from "svelte/elements";

  let { class: className, children, tone = "neutral", size, variant, ...props }: HTMLAttributes<HTMLElement> & BadgeOptions = $props();
</script>

<span {...props} class={["lesx-badge", className]} data-tone={tone} data-size={size} data-variant={variant}>{@render children?.()}</span>
