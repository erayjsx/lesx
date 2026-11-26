import type { Snippet } from "./util";

export const sidebarCollapsible: Snippet = {
  react: `import { Sidebar, SidebarLink } from "lesx-ui/react";
import { LayoutDashboard, Settings } from "lucide-react";
import { useState } from "react";
import "lesx-ui/styles";

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <Sidebar collapsed={collapsed} onCollapsedChange={setCollapsed} header={<strong>Brand</strong>}>
      <nav>
        <SidebarLink href="#overview" icon={<LayoutDashboard aria-hidden />} label="Overview" aria-current="page" />
        <SidebarLink href="#settings" icon={<Settings aria-hidden />} label="Settings" />
      </nav>
    </Sidebar>
  );
}`,
  vue: `<script setup lang="ts">
import { Sidebar, SidebarLink } from "lesx-ui/vue";
import { LayoutDashboard, Settings } from "lucide-vue-next";
import { ref } from "vue";
import "lesx-ui/styles";

const collapsed = ref(false);
</script>

<template>
  <Sidebar v-model:collapsed="collapsed">
    <template #header><strong>Brand</strong></template>
    <nav>
      <SidebarLink href="#overview" label="Overview" aria-current="page">
        <template #icon><LayoutDashboard aria-hidden="true" /></template>
      </SidebarLink>
      <SidebarLink href="#settings" label="Settings">
        <template #icon><Settings aria-hidden="true" /></template>
      </SidebarLink>
    </nav>
  </Sidebar>
</template>`,
  svelte: `<script lang="ts">
  import { Sidebar, SidebarLink } from "lesx-ui/svelte";
  import { LayoutDashboard, Settings } from "@lucide/svelte";
  import "lesx-ui/styles";

  let collapsed = $state(false);
</script>

<Sidebar bind:collapsed collapsible>
  {#snippet header()}<strong>Brand</strong>{/snippet}
  <nav>
    <SidebarLink href="#overview" label="Overview" aria-current="page">
      {#snippet icon()}<LayoutDashboard aria-hidden="true" />{/snippet}
    </SidebarLink>
    <SidebarLink href="#settings" label="Settings">
      {#snippet icon()}<Settings aria-hidden="true" />{/snippet}
    </SidebarLink>
  </nav>
</Sidebar>`,
  web: `<!-- Plain HTML has no components: the sidebar parts keep their classes, and your script
     toggles data-collapsed. Each link is an icon and a span; the span hides when collapsed. -->
<aside class="lesx-sidebar" data-collapsed aria-label="Example navigation">
  <header class="lesx-sidebar-header">
    <strong>Brand</strong>
    <button type="button" class="lesx-button lesx-button--quiet lesx-button--md lesx-icon-button lesx-sidebar-toggle"
      aria-expanded="false" aria-label="Expand sidebar"><!-- panel-left icon --></button>
  </header>
  <div class="lesx-sidebar-content">
    <nav>
      <a href="#overview" aria-current="page" title="Overview"><svg aria-hidden="true"><!-- icon --></svg><span>Overview</span></a>
      <a href="#settings" title="Settings"><svg aria-hidden="true"><!-- icon --></svg><span>Settings</span></a>
    </nav>
  </div>
</aside>`,
};
