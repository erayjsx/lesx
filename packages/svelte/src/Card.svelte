<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  let { class: className, children, variant, ...props }: HTMLAttributes<HTMLElement> & { variant?: "default" | "cover" } = $props();
</script>

<article {...props} class={["lesx-card", className]} data-variant={variant}>{@render children?.()}</article>
