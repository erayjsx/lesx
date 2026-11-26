import type { Framework } from "../frameworks";

type Snippet = Record<Framework, string>;

export const header: Snippet = {
  react: `import { Header, Nav } from "lesx-ui/react";
import "lesx-ui/styles";

<Header>
  <a href="/">Lesx</a>
  <Nav aria-label="Main">
    <a href="/docs">Docs</a>
    <a href="/blog">Blog</a>
  </Nav>
</Header>`,
  vue: `<script setup lang="ts">
import { Header, Nav } from "lesx-ui/vue";
import "lesx-ui/styles";
</script>

<template>
  <Header>
    <a href="/">Lesx</a>
    <Nav aria-label="Main">
      <a href="/docs">Docs</a>
      <a href="/blog">Blog</a>
    </Nav>
  </Header>
</template>`,
  svelte: `<script lang="ts">
  import { Header, Nav } from "lesx-ui/svelte";
  import "lesx-ui/styles";
</script>

<Header>
  <a href="/">Lesx</a>
  <Nav aria-label="Main">
    <a href="/docs">Docs</a>
    <a href="/blog">Blog</a>
  </Nav>
</Header>`,
  web: `<link rel="stylesheet" href="lesx-ui/styles/index.css" />

<!-- Plain HTML has no components, so the header and nav are marked with their class. -->
<header class="lesx-header">
  <a href="/">Lesx</a>
  <nav class="lesx-navigation-menu" aria-label="Main">
    <a href="/docs">Docs</a>
    <a href="/blog">Blog</a>
  </nav>
</header>`,
};

export const iconButton: Snippet = {
  react: `import { IconButton } from "lesx-ui/react";
import { Search } from "lucide-react";
import "lesx-ui/styles";

<IconButton variant="quiet" size="sm" aria-label="Search">
  <Search aria-hidden />
</IconButton>`,
  vue: `<script setup lang="ts">
import { IconButton } from "lesx-ui/vue";
import { Search } from "lucide-vue-next";
import "lesx-ui/styles";
</script>

<template>
  <IconButton variant="quiet" size="sm" aria-label="Search">
    <Search aria-hidden="true" />
  </IconButton>
</template>`,
  svelte: `<script lang="ts">
  import { IconButton } from "lesx-ui/svelte";
  import { Search } from "@lucide/svelte";
  import "lesx-ui/styles";
</script>

<IconButton variant="quiet" size="sm" aria-label="Search">
  <Search aria-hidden="true" />
</IconButton>`,
  web: `<script type="module">
  import "lesx-ui/web/button";
  import "lesx-ui/styles";
</script>

<!-- A button whose only child is an icon gets the square icon-button shape. -->
<ui-button>
  <button type="button" data-variant="quiet" data-size="sm" aria-label="Search">
    <svg aria-hidden="true"><!-- search icon --></svg>
  </button>
</ui-button>`,
};

export const pagination: Snippet = {
  react: `import {
  Pagination, PaginationEllipsis, PaginationItem, PaginationLink,
  PaginationList, PaginationNext, PaginationPrevious,
} from "lesx-ui/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "lesx-ui/styles";

<Pagination aria-label="Browse results" pageCount={8}>
  <PaginationList>
    {({ items }) => (
      <>
        <PaginationItem>
          <PaginationPrevious aria-label="Previous page"><ChevronLeft aria-hidden /></PaginationPrevious>
        </PaginationItem>
        {items.map((item) => (
          <PaginationItem key={item}>
            {typeof item === "number" ? <PaginationLink page={item} /> : <PaginationEllipsis />}
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext aria-label="Next page"><ChevronRight aria-hidden /></PaginationNext>
        </PaginationItem>
      </>
    )}
  </PaginationList>
</Pagination>`,
  vue: `<script setup lang="ts">
import {
  Pagination, PaginationEllipsis, PaginationItem, PaginationLink,
  PaginationList, PaginationNext, PaginationPrevious,
} from "lesx-ui/vue";
import { ChevronLeft, ChevronRight } from "lucide-vue-next";
import "lesx-ui/styles";
</script>

<template>
  <Pagination aria-label="Browse results" :page-count="8">
    <PaginationList v-slot="{ state }">
      <PaginationItem>
        <PaginationPrevious aria-label="Previous page"><ChevronLeft aria-hidden="true" /></PaginationPrevious>
      </PaginationItem>
      <PaginationItem v-for="item in state.items" :key="item">
        <PaginationLink v-if="typeof item === 'number'" :page="item" />
        <PaginationEllipsis v-else />
      </PaginationItem>
      <PaginationItem>
        <PaginationNext aria-label="Next page"><ChevronRight aria-hidden="true" /></PaginationNext>
      </PaginationItem>
    </PaginationList>
  </Pagination>
</template>`,
  svelte: `<script lang="ts">
  import {
    Pagination, PaginationEllipsis, PaginationItem, PaginationLink,
    PaginationList, PaginationNext, PaginationPrevious,
  } from "lesx-ui/svelte";
  import { ChevronLeft, ChevronRight } from "@lucide/svelte";
  import "lesx-ui/styles";
</script>

<Pagination aria-label="Browse results" pageCount={8}>
  <PaginationList>
    {#snippet children({ items })}
      <PaginationItem>
        <PaginationPrevious aria-label="Previous page"><ChevronLeft aria-hidden="true" /></PaginationPrevious>
      </PaginationItem>
      {#each items as item (item)}
        <PaginationItem>
          {#if typeof item === "number"}
            <PaginationLink page={item} />
          {:else}
            <PaginationEllipsis />
          {/if}
        </PaginationItem>
      {/each}
      <PaginationItem>
        <PaginationNext aria-label="Next page"><ChevronRight aria-hidden="true" /></PaginationNext>
      </PaginationItem>
    {/snippet}
  </PaginationList>
</Pagination>`,
  web: `<script type="module">
  import "lesx-ui/web/pagination";
  import "lesx-ui/styles";
</script>

<ui-pagination aria-label="Browse results" page-count="8">
  <ui-pagination-list>
    <ui-pagination-item>
      <ui-pagination-previous><button type="button" aria-label="Previous page"><!-- chevron-left svg --></button></ui-pagination-previous>
    </ui-pagination-item>
    <template>
      <ui-pagination-item>
        <ui-pagination-link><button type="button"></button></ui-pagination-link>
      </ui-pagination-item>
    </template>
    <ui-pagination-item>
      <ui-pagination-next><button type="button" aria-label="Next page"><!-- chevron-right svg --></button></ui-pagination-next>
    </ui-pagination-item>
  </ui-pagination-list>
</ui-pagination>`,
};

export const scrollShadow: Snippet = {
  react: `import { ScrollAreaContent, ScrollAreaViewport, ScrollShadow } from "lesx-ui/react";
import "lesx-ui/styles";

<ScrollShadow style={{ height: 160 }}>
  <ScrollAreaViewport role="region" aria-label="Changelog">
    <ScrollAreaContent>
      <ul>
        <li>Added regional preferences</li>
        <li>Improved search results</li>
        <li>Updated the billing page</li>
        <li>Added export actions</li>
      </ul>
    </ScrollAreaContent>
  </ScrollAreaViewport>
</ScrollShadow>`,
  vue: `<script setup lang="ts">
import { ScrollAreaContent, ScrollAreaViewport, ScrollShadow } from "lesx-ui/vue";
import "lesx-ui/styles";
</script>

<template>
  <ScrollShadow style="height: 160px">
    <ScrollAreaViewport role="region" aria-label="Changelog">
      <ScrollAreaContent>
        <ul>
          <li>Added regional preferences</li>
          <li>Improved search results</li>
          <li>Updated the billing page</li>
          <li>Added export actions</li>
        </ul>
      </ScrollAreaContent>
    </ScrollAreaViewport>
  </ScrollShadow>
</template>`,
  svelte: `<script lang="ts">
  import { ScrollAreaContent, ScrollAreaViewport, ScrollShadow } from "lesx-ui/svelte";
  import "lesx-ui/styles";
</script>

<ScrollShadow style="height: 160px">
  <ScrollAreaViewport role="region" aria-label="Changelog">
    <ScrollAreaContent>
      <ul>
        <li>Added regional preferences</li>
        <li>Improved search results</li>
        <li>Updated the billing page</li>
        <li>Added export actions</li>
      </ul>
    </ScrollAreaContent>
  </ScrollAreaViewport>
</ScrollShadow>`,
  web: `<script type="module">
  import "lesx-ui/web/scroll-shadow";
  import "lesx-ui/styles";
</script>

<ui-scroll-area style="height: 160px">
  <ui-scroll-area-viewport role="region" aria-label="Changelog" tabindex="0">
    <ui-scroll-area-content>
      <ul>
        <li>Added regional preferences</li>
        <li>Improved search results</li>
        <li>Updated the billing page</li>
        <li>Added export actions</li>
      </ul>
    </ui-scroll-area-content>
  </ui-scroll-area-viewport>
</ui-scroll-area>`,
};

export const routeProgress: Snippet = {
  react: `import { RouteProgress } from "lesx-ui/react";
import "lesx-ui/styles";

// pending comes from your router, e.g. useNavigation().state === "loading"
<RouteProgress pending={pending} label="Loading" />`,
  vue: `<script setup lang="ts">
import { RouteProgress } from "lesx-ui/vue";
import "lesx-ui/styles";

defineProps<{ pending: boolean }>();
</script>

<template>
  <RouteProgress :pending="pending" label="Loading" />
</template>`,
  svelte: `<script lang="ts">
  import { navigating } from "$app/state";
  import { RouteProgress } from "lesx-ui/svelte";
  import "lesx-ui/styles";
</script>

<RouteProgress pending={navigating.to !== null} label="Loading" />`,
  web: `<script type="module">
  import "lesx-ui/web/route-progress";
  import "lesx-ui/styles";

  const progress = document.querySelector("lesx-route-progress");
  progress.start(); // when navigation begins
  // progress.finish(); when it settles
</script>

<lesx-route-progress label="Loading"></lesx-route-progress>`,
};
