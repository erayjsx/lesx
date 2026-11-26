<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  let { class: className, children, ...props }: HTMLAttributes<HTMLDivElement> = $props();
</script>

<div {...props} class={["lesx-avatar-group", className]} role="group">
  {@render children?.()}
</div>
