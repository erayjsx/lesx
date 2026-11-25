<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  let { class: className, children, ...props }: HTMLAttributes<HTMLElement> = $props();
</script>

<article {...props} class={["lesx-card", className]}>{@render children?.()}</article>
