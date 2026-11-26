<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  let {
    current = false,
    class: className,
    children,
    ...props
  }: HTMLAttributes<HTMLLIElement> & { current?: boolean } = $props();
</script>

<li
  {...props}
  class={["lesx-breadcrumb-item", className]}
  aria-current={current ? "page" : undefined}
  data-current={current ? "" : undefined}
>
  {@render children?.()}
</li>
