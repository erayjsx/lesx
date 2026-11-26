<script lang="ts">
  import type { SidebarVariant } from "@lesx/core";
  import { sidebarToggleClass, sidebarToggleIcon } from "@lesx/styles";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  let {
    class: className,
    children,
    header,
    footer,
    variant = "normal",
    collapsed = $bindable(false),
    collapsible = false,
    toggleLabel,
    "aria-label": label = "Sidebar",
    ...props
  }: HTMLAttributes<HTMLElement> & {
    variant?: SidebarVariant;
    /** Narrow, icon-only rail. Use SidebarLink (or an svg and a span in each link). */
    collapsed?: boolean;
    /** Adds the collapse toggle to the header; bind `collapsed` to follow it. */
    collapsible?: boolean;
    toggleLabel?: string;
    header?: Snippet;
    footer?: Snippet;
  } = $props();
</script>

<!-- Header, scrollable content and footer, like the Nuxt kit's UiSidebar. -->
<aside {...props} class={["lesx-sidebar", className]} data-variant={variant} data-collapsed={collapsed || undefined} aria-label={label}>
  {#if header || collapsible}
    <header class="lesx-sidebar-header">
      {@render header?.()}
      {#if collapsible}
        <button type="button" class={sidebarToggleClass} aria-expanded={!collapsed} aria-label={toggleLabel ?? (collapsed ? "Expand sidebar" : "Collapse sidebar")} onclick={() => (collapsed = !collapsed)}>{@html sidebarToggleIcon}</button>
      {/if}
    </header>
  {/if}
  <div class="lesx-sidebar-content">{@render children?.()}</div>
  {#if footer}<footer class="lesx-sidebar-footer">{@render footer()}</footer>{/if}
</aside>
