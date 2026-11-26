<script lang="ts">
  import type { BreadcrumbOptions } from "@lesx/core";
  import type { HTMLAttributes } from "svelte/elements";

  let {
    separator = "chevron",
    "aria-label": ariaLabel = "Breadcrumb",
    class: className,
    children,
    ...props
  }: HTMLAttributes<HTMLElement> & BreadcrumbOptions = $props();
</script>

<nav
  {...props}
  aria-label={ariaLabel}
  class={["lesx-breadcrumb", className]}
  data-separator={separator !== "chevron" ? separator : undefined}
>
  <ol>{@render children?.()}</ol>
</nav>
