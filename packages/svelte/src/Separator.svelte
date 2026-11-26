<script lang="ts">
  import type { SeparatorOptions } from "@lesx/core";
  import type { HTMLAttributes } from "svelte/elements";

  let {
    orientation = "horizontal",
    decorative = false,
    label,
    class: className,
    children,
    ...props
  }: HTMLAttributes<HTMLDivElement> & SeparatorOptions = $props();

  const hasContent = $derived(Boolean(children) || label != null);
</script>

<div
  {...props}
  role={decorative ? "none" : "separator"}
  aria-orientation={decorative ? undefined : orientation}
  class={["lesx-separator", className]}
  data-orientation={orientation !== "horizontal" ? orientation : undefined}
  data-labeled={hasContent ? "" : undefined}
>
  {#if children}
    {@render children()}
  {:else if label != null}
    {label}
  {/if}
</div>
