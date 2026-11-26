import type { Framework } from "../frameworks";

type Snippets = Record<Framework, string>;

export const avatarBasic: Snippets = {
  react: `import { Avatar, AvatarGroup } from "lesx-ui/react";
import "lesx-ui/styles";

<AvatarGroup aria-label="Team members">
  <Avatar alt="Ada Lovelace" fallback="AL" status="online" />
  <Avatar alt="Grace Hopper" fallback="GH" status="away" />
  <Avatar alt="Alan Turing" fallback="AT" status="busy" />
</AvatarGroup>`,
  vue: `<script setup lang="ts">
import { Avatar, AvatarGroup } from "lesx-ui/vue";
import "lesx-ui/styles";
</script>

<template>
  <AvatarGroup aria-label="Team members">
    <Avatar alt="Ada Lovelace" fallback="AL" status="online" />
    <Avatar alt="Grace Hopper" fallback="GH" status="away" />
    <Avatar alt="Alan Turing" fallback="AT" status="busy" />
  </AvatarGroup>
</template>`,
  svelte: `<script lang="ts">
  import { Avatar, AvatarGroup } from "lesx-ui/svelte";
  import "lesx-ui/styles";
</script>

<AvatarGroup aria-label="Team members">
  <Avatar alt="Ada Lovelace" fallback="AL" status="online" />
  <Avatar alt="Grace Hopper" fallback="GH" status="away" />
  <Avatar alt="Alan Turing" fallback="AT" status="busy" />
</AvatarGroup>`,
  web: `<div class="lesx-avatar-group" role="group" aria-label="Team members">
  <span class="lesx-avatar" role="img" aria-label="Ada Lovelace" data-status="online">AL</span>
  <span class="lesx-avatar" role="img" aria-label="Grace Hopper" data-status="away">GH</span>
  <span class="lesx-avatar" role="img" aria-label="Alan Turing" data-status="busy">AT</span>
</div>`,
};

export const avatarSizes: Snippets = {
  react: `<Avatar fallback="XS" size="xs" />
<Avatar fallback="SM" size="sm" />
<Avatar fallback="MD" size="md" />
<Avatar fallback="LG" size="lg" />
<Avatar fallback="XL" size="xl" shape="square" />`,
  vue: `<Avatar fallback="XS" size="xs" />
<Avatar fallback="SM" size="sm" />
<Avatar fallback="MD" size="md" />
<Avatar fallback="LG" size="lg" />
<Avatar fallback="XL" size="xl" shape="square" />`,
  svelte: `<Avatar fallback="XS" size="xs" />
<Avatar fallback="SM" size="sm" />
<Avatar fallback="MD" size="md" />
<Avatar fallback="LG" size="lg" />
<Avatar fallback="XL" size="xl" shape="square" />`,
  web: `<span class="lesx-avatar" data-size="xs">XS</span>
<span class="lesx-avatar" data-size="sm">SM</span>
<span class="lesx-avatar">MD</span>
<span class="lesx-avatar" data-size="lg">LG</span>
<span class="lesx-avatar" data-size="xl" data-shape="square">XL</span>`,
};

export const alertTones: Snippets = {
  react: `import { Alert } from "lesx-ui/react";
import "lesx-ui/styles";

<Alert tone="info" title="New version available">
  Lesx 0.1 includes six new primitives across all four frameworks.
</Alert>
<Alert tone="success" title="Deployment complete">
  Your production build is live.
</Alert>
<Alert tone="warning" title="Scheduled maintenance">
  Systems will be briefly offline at midnight.
</Alert>
<Alert tone="danger" title="Payment failed">
  Update your billing method to avoid service interruption.
</Alert>`,
  vue: `<script setup lang="ts">
import { Alert } from "lesx-ui/vue";
import "lesx-ui/styles";
</script>

<template>
  <Alert tone="info" title="New version available">
    Lesx 0.1 includes six new primitives across all four frameworks.
  </Alert>
  <Alert tone="success" title="Deployment complete">
    Your production build is live.
  </Alert>
  <Alert tone="warning" title="Scheduled maintenance">
    Systems will be briefly offline at midnight.
  </Alert>
  <Alert tone="danger" title="Payment failed">
    Update your billing method to avoid service interruption.
  </Alert>
</template>`,
  svelte: `<script lang="ts">
  import { Alert } from "lesx-ui/svelte";
  import "lesx-ui/styles";
</script>

<Alert tone="info" title="New version available">
  Lesx 0.1 includes six new primitives across all four frameworks.
</Alert>
<Alert tone="success" title="Deployment complete">
  Your production build is live.
</Alert>
<Alert tone="warning" title="Scheduled maintenance">
  Systems will be briefly offline at midnight.
</Alert>
<Alert tone="danger" title="Payment failed">
  Update your billing method to avoid service interruption.
</Alert>`,
  web: `<div class="lesx-alert" role="status" data-tone="info">
  <div class="lesx-alert-body">
    <p class="lesx-alert-title">New version available</p>
    <div class="lesx-alert-description">Lesx 0.1 includes six new primitives across all four frameworks.</div>
  </div>
</div>`,
};

export const alertVariants: Snippets = {
  react: `<Alert tone="info" variant="subtle" title="Subtle">Soft tinted background.</Alert>
<Alert tone="info" variant="outline" title="Outline">Transparent surface with tinted border.</Alert>
<Alert tone="danger" variant="solid" title="Solid">High-emphasis solid banner.</Alert>`,
  vue: `<Alert tone="info" variant="subtle" title="Subtle">Soft tinted background.</Alert>
<Alert tone="info" variant="outline" title="Outline">Transparent surface with tinted border.</Alert>
<Alert tone="danger" variant="solid" title="Solid">High-emphasis solid banner.</Alert>`,
  svelte: `<Alert tone="info" variant="subtle" title="Subtle">Soft tinted background.</Alert>
<Alert tone="info" variant="outline" title="Outline">Transparent surface with tinted border.</Alert>
<Alert tone="danger" variant="solid" title="Solid">High-emphasis solid banner.</Alert>`,
  web: `<div class="lesx-alert" role="status" data-tone="info" data-variant="outline">
  <div class="lesx-alert-body">
    <p class="lesx-alert-title">Outline</p>
    <div class="lesx-alert-description">Transparent surface with tinted border.</div>
  </div>
</div>`,
};

export const progressBasic: Snippets = {
  react: `import { Progress } from "lesx-ui/react";
import "lesx-ui/styles";

<Progress aria-label="Upload progress" value={65} />
<Progress aria-label="Completed" value={100} tone="success" size="lg" />
<Progress aria-label="Loading" />`,
  vue: `<script setup lang="ts">
import { Progress } from "lesx-ui/vue";
import "lesx-ui/styles";
</script>

<template>
  <Progress aria-label="Upload progress" :value="65" />
  <Progress aria-label="Completed" :value="100" tone="success" size="lg" />
  <Progress aria-label="Loading" />
</template>`,
  svelte: `<script lang="ts">
  import { Progress } from "lesx-ui/svelte";
  import "lesx-ui/styles";
</script>

<Progress aria-label="Upload progress" value={65} />
<Progress aria-label="Completed" value={100} tone="success" size="lg" />
<Progress aria-label="Loading" />`,
  web: `<div class="lesx-progress" role="progressbar" aria-label="Upload progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="65">
  <div class="lesx-progress-bar" style="--lesx-progress-value: 65%"></div>
</div>
<div class="lesx-progress" role="progressbar" aria-label="Loading" aria-valuemin="0" aria-valuemax="100" data-indeterminate>
  <div class="lesx-progress-bar"></div>
</div>`,
};

export const separatorBasic: Snippets = {
  react: `import { Separator } from "lesx-ui/react";
import "lesx-ui/styles";

<Separator />
<Separator label="or continue with" />`,
  vue: `<script setup lang="ts">
import { Separator } from "lesx-ui/vue";
import "lesx-ui/styles";
</script>

<template>
  <Separator />
  <Separator label="or continue with" />
</template>`,
  svelte: `<script lang="ts">
  import { Separator } from "lesx-ui/svelte";
  import "lesx-ui/styles";
</script>

<Separator />
<Separator label="or continue with" />`,
  web: `<div class="lesx-separator" role="separator" aria-orientation="horizontal"></div>
<div class="lesx-separator" role="separator" aria-orientation="horizontal" data-labeled>or continue with</div>`,
};

export const kbdBasic: Snippets = {
  react: `import { Kbd } from "lesx-ui/react";
import "lesx-ui/styles";

<p>Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to open commands.</p>
<Kbd size="sm">Esc</Kbd>
<Kbd size="lg">Enter</Kbd>`,
  vue: `<script setup lang="ts">
import { Kbd } from "lesx-ui/vue";
import "lesx-ui/styles";
</script>

<template>
  <p>Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to open commands.</p>
  <Kbd size="sm">Esc</Kbd>
  <Kbd size="lg">Enter</Kbd>
</template>`,
  svelte: `<script lang="ts">
  import { Kbd } from "lesx-ui/svelte";
  import "lesx-ui/styles";
</script>

<p>Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to open commands.</p>
<Kbd size="sm">Esc</Kbd>
<Kbd size="lg">Enter</Kbd>`,
  web: `<p>Press <kbd class="lesx-kbd">⌘</kbd> <kbd class="lesx-kbd">K</kbd> to open commands.</p>
<kbd class="lesx-kbd" data-size="sm">Esc</kbd>
<kbd class="lesx-kbd" data-size="lg">Enter</kbd>`,
};

export const breadcrumbBasic: Snippets = {
  react: `import { Breadcrumb, BreadcrumbItem } from "lesx-ui/react";
import "lesx-ui/styles";

<Breadcrumb>
  <BreadcrumbItem><a href="/">Home</a></BreadcrumbItem>
  <BreadcrumbItem><a href="/components/">Components</a></BreadcrumbItem>
  <BreadcrumbItem current>Breadcrumb</BreadcrumbItem>
</Breadcrumb>

<Breadcrumb separator="slash">
  <BreadcrumbItem><a href="/">Docs</a></BreadcrumbItem>
  <BreadcrumbItem current>Guides</BreadcrumbItem>
</Breadcrumb>`,
  vue: `<script setup lang="ts">
import { Breadcrumb, BreadcrumbItem } from "lesx-ui/vue";
import "lesx-ui/styles";
</script>

<template>
  <Breadcrumb>
    <BreadcrumbItem><a href="/">Home</a></BreadcrumbItem>
    <BreadcrumbItem><a href="/components/">Components</a></BreadcrumbItem>
    <BreadcrumbItem current>Breadcrumb</BreadcrumbItem>
  </Breadcrumb>
</template>`,
  svelte: `<script lang="ts">
  import { Breadcrumb, BreadcrumbItem } from "lesx-ui/svelte";
  import "lesx-ui/styles";
</script>

<Breadcrumb>
  <BreadcrumbItem><a href="/">Home</a></BreadcrumbItem>
  <BreadcrumbItem><a href="/components/">Components</a></BreadcrumbItem>
  <BreadcrumbItem current>Breadcrumb</BreadcrumbItem>
</Breadcrumb>`,
  web: `<nav class="lesx-breadcrumb" aria-label="Breadcrumb">
  <ol>
    <li class="lesx-breadcrumb-item"><a href="/">Home</a></li>
    <li class="lesx-breadcrumb-item"><a href="/components/">Components</a></li>
    <li class="lesx-breadcrumb-item" aria-current="page" data-current>Breadcrumb</li>
  </ol>
</nav>`,
};

export const sliderBasic: Snippets = {
  react: `import { Slider } from "lesx-ui/react";
import "lesx-ui/styles";

<Slider aria-label="Volume" min={0} max={100} defaultValue={40} />
<Slider aria-label="Brightness" min={0} max={100} defaultValue={75} size="lg" tone="success" />`,
  vue: `<script setup lang="ts">
import { Slider } from "lesx-ui/vue";
import "lesx-ui/styles";
</script>

<template>
  <Slider aria-label="Volume" :min="0" :max="100" :value="40" />
  <Slider aria-label="Brightness" :min="0" :max="100" :value="75" size="lg" tone="success" />
</template>`,
  svelte: `<script lang="ts">
  import { Slider } from "lesx-ui/svelte";
  import "lesx-ui/styles";
</script>

<Slider aria-label="Volume" min={0} max={100} value={40} />
<Slider aria-label="Brightness" min={0} max={100} value={75} size="lg" tone="success" />`,
  web: `<div class="lesx-slider" style="--lesx-slider-ratio: 0.4">
  <span class="lesx-slider-fill" aria-hidden="true"></span>
  <span class="lesx-slider-thumb" aria-hidden="true"></span>
  <input type="range" aria-label="Volume" min="0" max="100" value="40" />
</div>`,
};

export const spinnerBasic: Snippets = {
  react: `import { Spinner } from "lesx-ui/react";
import "lesx-ui/styles";

<Spinner size="sm" />
<Spinner tone="primary" />
<Spinner size="lg" tone="muted" label="Syncing workspace" />`,
  vue: `<script setup lang="ts">
import { Spinner } from "lesx-ui/vue";
import "lesx-ui/styles";
</script>

<template>
  <Spinner size="sm" />
  <Spinner tone="primary" />
  <Spinner size="lg" tone="muted" label="Syncing workspace" />
</template>`,
  svelte: `<script lang="ts">
  import { Spinner } from "lesx-ui/svelte";
  import "lesx-ui/styles";
</script>

<Spinner size="sm" />
<Spinner tone="primary" />
<Spinner size="lg" tone="muted" label="Syncing workspace" />`,
  web: `<span class="lesx-spinner" role="status" aria-label="Loading" data-size="sm"></span>
<span class="lesx-spinner" role="status" aria-label="Loading" data-tone="primary"></span>
<span class="lesx-spinner" role="status" aria-label="Syncing workspace" data-size="lg" data-tone="muted"></span>`,
};
