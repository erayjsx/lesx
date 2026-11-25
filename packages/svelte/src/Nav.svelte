<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  let { class: className, children, "aria-label": label = "Navigation", ...props }: HTMLAttributes<HTMLElement> = $props();
</script>

<nav {...props} class={["lesx-navigation-menu", className]} aria-label={label}>{@render children?.()}</nav>
