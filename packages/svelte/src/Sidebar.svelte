<script lang="ts">
  import type { SidebarVariant } from "@lesx/core";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  let {
    class: className,
    children,
    header,
    footer,
    variant = "normal",
    collapsed = false,
    "aria-label": label = "Sidebar",
    ...props
  }: HTMLAttributes<HTMLElement> & { variant?: SidebarVariant; collapsed?: boolean; header?: Snippet; footer?: Snippet } = $props();
</script>

<!-- Header, scrollable content and footer, like the Nuxt kit's UiSidebar. -->
<aside {...props} class={["lesx-sidebar", className]} data-variant={variant} data-collapsed={collapsed || undefined} aria-label={label}>
  {#if header}<header class="lesx-sidebar-header">{@render header()}</header>{/if}
  <div class="lesx-sidebar-content">{@render children?.()}</div>
  {#if footer}<footer class="lesx-sidebar-footer">{@render footer()}</footer>{/if}
</aside>
