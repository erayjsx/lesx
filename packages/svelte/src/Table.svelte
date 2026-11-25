<script lang="ts">
  import "@lesx/web/table";
  import type { TableOptions } from "@lesx/core";
  import type { HTMLAttributes } from "svelte/elements";

  let { children, variant, density, striped, stickyHeader, ...props }: HTMLAttributes<HTMLElement> & TableOptions = $props();
</script>

<lesx-table
  data-variant={variant}
  data-density={density}
  data-striped={striped ? "" : undefined}
  data-sticky-header={stickyHeader ? "" : undefined}
  {...props}
>{@render children?.()}</lesx-table>
