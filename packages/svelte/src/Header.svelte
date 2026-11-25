<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  let { class: className, children, ...props }: HTMLAttributes<HTMLElement> = $props();
</script>

<header {...props} class={["lesx-header", className]}>{@render children?.()}</header>
