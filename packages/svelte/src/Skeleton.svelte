<script lang="ts">
  import { skeletonStyle, type SkeletonOptions } from "@lesx/core";
  import type { HTMLAttributes } from "svelte/elements";

  let { class: className, children, variant, animation, width, height, style, ...props }: HTMLAttributes<HTMLElement> & SkeletonOptions = $props();
  const size = $derived(Object.entries(skeletonStyle({ width, height })).map(([k, v]) => `${k}:${v}`).join(";"));
</script>

<span {...props} class={["lesx-skeleton", className]} data-variant={variant} data-animation={animation} style={[size, style].filter(Boolean).join(";")} aria-hidden="true">{@render children?.()}</span>
