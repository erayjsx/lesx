import { same } from "./util";

// --- Badge
export const badge = same(["Badge"], `<Badge tone="accent">Active</Badge>`,
  `<link rel="stylesheet" href="lesx-ui/styles/index.css" />\n\n<span class="lesx-badge" data-tone="accent">Active</span>`);

export const badgeOutline = same(["Badge"], `<Badge variant="outline">Beta</Badge>`,
  `<span class="lesx-badge" data-variant="outline">Beta</span>`);

export const badgeTones = same(["Badge"], `<Badge tone="success">Published</Badge>
<Badge tone="warning">Pending</Badge>
<Badge tone="danger">Failed</Badge>`, `<span class="lesx-badge" data-tone="success">Published</span>
<span class="lesx-badge" data-tone="warning">Pending</span>
<span class="lesx-badge" data-tone="danger">Failed</span>`);

export const badgeSizes = same(["Badge"], `<Badge size="sm">Small</Badge>
<Badge size="md">Medium</Badge>
<Badge size="lg"><span aria-hidden="true">✓</span> Verified</Badge>`, `<span class="lesx-badge" data-size="sm">Small</span>
<span class="lesx-badge" data-size="md">Medium</span>
<span class="lesx-badge" data-size="lg"><span aria-hidden="true">✓</span> Verified</span>`);

// --- Card: an img is the artwork, a footer holds the actions, anything else is the body.
const cardBody = (variant = "") => `<Card${variant}>
  <img src="/cover.jpg" alt="" />
  <div>
    <h3>LegosX 2.3.3 is here</h3>
    <p>Explore the updated watch party and 60 FPS playback.</p>
  </div>
  <footer>
    <Button variant="quiet">Explore components</Button>
  </footer>
</Card>`;
const cardHtml = (variant = "") => `<article class="lesx-card"${variant}>
  <img src="/cover.jpg" alt="" />
  <div>
    <h3>LegosX 2.3.3 is here</h3>
    <p>Explore the updated watch party and 60 FPS playback.</p>
  </div>
  <footer>
    <ui-button><button type="button" data-variant="quiet">Explore components</button></ui-button>
  </footer>
</article>`;

export const card = same(["Card"], `<Card>
  <div>
    <h3>Billing</h3>
    <p>Manage your invoices.</p>
  </div>
</Card>`, `<article class="lesx-card">
  <div>
    <h3>Billing</h3>
    <p>Manage your invoices.</p>
  </div>
</article>`);
export const cardImage = same(["Button", "Card"], cardBody(), cardHtml());
export const cardCover = same(["Button", "Card"], cardBody(' variant="cover"'), cardHtml(' data-variant="cover"'));

// --- Bottom Tabs: Tabs with placement="bottom". Each tab is an icon plus its label.
const bottomTabs = (variant: string) => ({
  react: `import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "lesx-ui/react";
import { House, Search, Settings } from "lucide-react";
import "lesx-ui/styles";

<Tabs placement="bottom" variant="${variant}" defaultValue="home">
  <TabsPanel value="home">Your workspace at a glance.</TabsPanel>
  <TabsPanel value="search">Find something in your workspace.</TabsPanel>
  <TabsPanel value="settings">Manage your workspace preferences.</TabsPanel>
  <TabsList aria-label="Workspace views">
    <TabsIndicator />
    <TabsTab value="home"><House aria-hidden /><span>Home</span></TabsTab>
    <TabsTab value="search"><Search aria-hidden /><span>Search</span></TabsTab>
    <TabsTab value="settings"><Settings aria-hidden /><span>Settings</span></TabsTab>
  </TabsList>
</Tabs>`,
  vue: `<script setup lang="ts">
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "lesx-ui/vue";
import { House, Search, Settings } from "lucide-vue-next";
import "lesx-ui/styles";
</script>

<template>
  <Tabs placement="bottom" variant="${variant}" default-value="home">
    <TabsPanel value="home">Your workspace at a glance.</TabsPanel>
    <TabsPanel value="search">Find something in your workspace.</TabsPanel>
    <TabsPanel value="settings">Manage your workspace preferences.</TabsPanel>
    <TabsList aria-label="Workspace views">
      <TabsIndicator />
      <TabsTab value="home"><House aria-hidden="true" /><span>Home</span></TabsTab>
      <TabsTab value="search"><Search aria-hidden="true" /><span>Search</span></TabsTab>
      <TabsTab value="settings"><Settings aria-hidden="true" /><span>Settings</span></TabsTab>
    </TabsList>
  </Tabs>
</template>`,
  svelte: `<script lang="ts">
  import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "lesx-ui/svelte";
  import { House, Search, Settings } from "@lucide/svelte";
  import "lesx-ui/styles";
</script>

<Tabs placement="bottom" variant="${variant}" defaultValue="home">
  <TabsPanel value="home">Your workspace at a glance.</TabsPanel>
  <TabsPanel value="search">Find something in your workspace.</TabsPanel>
  <TabsPanel value="settings">Manage your workspace preferences.</TabsPanel>
  <TabsList aria-label="Workspace views">
    <TabsIndicator />
    <TabsTab value="home"><House aria-hidden="true" /><span>Home</span></TabsTab>
    <TabsTab value="search"><Search aria-hidden="true" /><span>Search</span></TabsTab>
    <TabsTab value="settings"><Settings aria-hidden="true" /><span>Settings</span></TabsTab>
  </TabsList>
</Tabs>`,
  web: `<script type="module">
  import "lesx-ui/web/tabs";
  import "lesx-ui/styles";
</script>

<ui-tabs data-placement="bottom" data-variant="${variant}" default-value="home">
  <ui-tabs-panel value="home">Your workspace at a glance.</ui-tabs-panel>
  <ui-tabs-panel value="search" hidden>Find something in your workspace.</ui-tabs-panel>
  <ui-tabs-panel value="settings" hidden>Manage your workspace preferences.</ui-tabs-panel>
  <ui-tabs-list aria-label="Workspace views">
    <ui-tabs-indicator></ui-tabs-indicator>
    <ui-tabs-tab value="home"><button type="button"><svg aria-hidden="true"><!-- house --></svg><span>Home</span></button></ui-tabs-tab>
    <ui-tabs-tab value="search"><button type="button"><svg aria-hidden="true"><!-- search --></svg><span>Search</span></button></ui-tabs-tab>
    <ui-tabs-tab value="settings"><button type="button"><svg aria-hidden="true"><!-- settings --></svg><span>Settings</span></button></ui-tabs-tab>
  </ui-tabs-list>
</ui-tabs>`,
});
export const bottomTabsPill = bottomTabs("pill");
export const bottomTabsNormal = bottomTabs("normal");
