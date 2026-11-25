<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  let { class: className, children, ...props }: HTMLAttributes<HTMLElement> = $props();
</script>

<span {...props} class={["lesx-skeleton", className]} aria-hidden="true">{@render children?.()}</span>
