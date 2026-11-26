// Usage snippets per framework, shown by <FwCode>. Parts are styled through their data-slot,
// so none of these need a class.
import type { Framework } from "../frameworks";

type Snippet = Record<Framework, string>;

export const accordion: Snippet = {
  react: `import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from "lesx/react";
import "lesx/styles";

export function Faq() {
  return (
    <Accordion>
      <AccordionItem value="shipping">
        <AccordionHeader>
          <AccordionTrigger>Shipping details</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Standard shipping takes three business days.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionHeader>
          <AccordionTrigger>Returns</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Return eligible items within 30 days.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}`,
  vue: `<script setup lang="ts">
import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from "lesx/vue";
import "lesx/styles";
</script>

<template>
  <Accordion>
    <AccordionItem value="shipping">
      <AccordionHeader>
        <AccordionTrigger>Shipping details</AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel>Standard shipping takes three business days.</AccordionPanel>
    </AccordionItem>
    <AccordionItem value="returns">
      <AccordionHeader>
        <AccordionTrigger>Returns</AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel>Return eligible items within 30 days.</AccordionPanel>
    </AccordionItem>
  </Accordion>
</template>`,
  svelte: `<script lang="ts">
  import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from "lesx/svelte";
  import "lesx/styles";
</script>

<Accordion>
  <AccordionItem value="shipping">
    <AccordionHeader>
      <AccordionTrigger>Shipping details</AccordionTrigger>
    </AccordionHeader>
    <AccordionPanel>Standard shipping takes three business days.</AccordionPanel>
  </AccordionItem>
  <AccordionItem value="returns">
    <AccordionHeader>
      <AccordionTrigger>Returns</AccordionTrigger>
    </AccordionHeader>
    <AccordionPanel>Return eligible items within 30 days.</AccordionPanel>
  </AccordionItem>
</Accordion>`,
  web: `<script type="module">
  import "lesx/web/accordion";
  import "lesx/styles";
</script>

<ui-accordion>
  <ui-accordion-item value="shipping">
    <ui-accordion-header>
      <h4>
        <ui-accordion-trigger><button type="button">Shipping details</button></ui-accordion-trigger>
      </h4>
    </ui-accordion-header>
    <ui-accordion-panel hidden>
      <p>Standard shipping takes three business days.</p>
    </ui-accordion-panel>
  </ui-accordion-item>
  <ui-accordion-item value="returns">
    <ui-accordion-header>
      <h4>
        <ui-accordion-trigger><button type="button">Returns</button></ui-accordion-trigger>
      </h4>
    </ui-accordion-header>
    <ui-accordion-panel hidden>
      <p>Return eligible items within 30 days.</p>
    </ui-accordion-panel>
  </ui-accordion-item>
</ui-accordion>`,
};

export const checkbox: Snippet = {
  react: `import { Checkbox } from "lesx/react";
import "lesx/styles";

<label>
  <Checkbox name="updates" />
  Receive updates
</label>`,
  vue: `<script setup lang="ts">
import { Checkbox } from "lesx/vue";
import "lesx/styles";
</script>

<template>
  <label>
    <Checkbox name="updates" />
    Receive updates
  </label>
</template>`,
  svelte: `<script lang="ts">
  import { Checkbox } from "lesx/svelte";
  import "lesx/styles";
</script>

<label>
  <Checkbox name="updates" />
  Receive updates
</label>`,
  web: `<script type="module">
  import "lesx/web/checkbox";
  import "lesx/styles";
</script>

<label>
  <ui-checkbox name="updates"></ui-checkbox>
  Receive updates
</label>`,
};

export const switchField: Snippet = {
  react: `import { Field, FieldLabel, Switch, SwitchThumb } from "lesx/react";
import "lesx/styles";

<Field name="alerts">
  <FieldLabel>Enable alerts</FieldLabel>
  <Switch>
    <SwitchThumb />
  </Switch>
</Field>`,
  vue: `<script setup lang="ts">
import { Field, FieldLabel, Switch, SwitchThumb } from "lesx/vue";
import "lesx/styles";
</script>

<template>
  <Field name="alerts">
    <FieldLabel>Enable alerts</FieldLabel>
    <Switch>
      <SwitchThumb />
    </Switch>
  </Field>
</template>`,
  svelte: `<script lang="ts">
  import { Field, FieldLabel, Switch, SwitchThumb } from "lesx/svelte";
  import "lesx/styles";
</script>

<Field name="alerts">
  <FieldLabel>Enable alerts</FieldLabel>
  <Switch>
    <SwitchThumb />
  </Switch>
</Field>`,
  web: `<script type="module">
  import "lesx/web/field";
  import "lesx/web/switch";
  import "lesx/styles";
</script>

<ui-field name="alerts">
  <ui-field-label>Enable alerts</ui-field-label>
  <ui-switch>
    <ui-switch-thumb></ui-switch-thumb>
  </ui-switch>
</ui-field>`,
};

export const radio: Snippet = {
  react: `import { Radio, RadioGroup, RadioIndicator } from "lesx/react";
import "lesx/styles";

<RadioGroup name="delivery" aria-label="Delivery speed" defaultValue="standard" data-variant="card">
  <label>
    <Radio value="standard"><RadioIndicator /></Radio>
    Standard
  </label>
  <label>
    <Radio value="express"><RadioIndicator /></Radio>
    Express
  </label>
</RadioGroup>`,
  vue: `<script setup lang="ts">
import { Radio, RadioGroup, RadioIndicator } from "lesx/vue";
import "lesx/styles";
</script>

<template>
  <RadioGroup name="delivery" aria-label="Delivery speed" default-value="standard" data-variant="card">
    <label>
      <Radio value="standard"><RadioIndicator /></Radio>
      Standard
    </label>
    <label>
      <Radio value="express"><RadioIndicator /></Radio>
      Express
    </label>
  </RadioGroup>
</template>`,
  svelte: `<script lang="ts">
  import { Radio, RadioGroup, RadioIndicator } from "lesx/svelte";
  import "lesx/styles";
</script>

<RadioGroup name="delivery" aria-label="Delivery speed" defaultValue="standard" data-variant="card">
  <label>
    <Radio value="standard"><RadioIndicator /></Radio>
    Standard
  </label>
  <label>
    <Radio value="express"><RadioIndicator /></Radio>
    Express
  </label>
</RadioGroup>`,
  web: `<script type="module">
  import "lesx/web/radio";
  import "lesx/styles";
</script>

<ui-radio-group name="delivery" aria-label="Delivery speed" default-value="standard" data-variant="card">
  <label>
    <ui-radio value="standard"><ui-radio-indicator></ui-radio-indicator></ui-radio>
    Standard
  </label>
  <label>
    <ui-radio value="express"><ui-radio-indicator></ui-radio-indicator></ui-radio>
    Express
  </label>
</ui-radio-group>`,
};

export const select: Snippet = {
  react: `import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "lesx/react";
import { ChevronDown } from "lucide-react";
import "lesx/styles";

<Select placeholder="Choose a role">
  <SelectLabel>Account role</SelectLabel>
  <SelectTrigger>
    <SelectValue />
    <ChevronDown aria-hidden />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="viewer">Viewer</SelectItem>
    <SelectItem value="editor">Editor</SelectItem>
    <SelectItem value="admin">Administrator</SelectItem>
  </SelectContent>
</Select>`,
  vue: `<script setup lang="ts">
import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "lesx/vue";
import { ChevronDown } from "lucide-vue-next";
import "lesx/styles";
</script>

<template>
  <Select placeholder="Choose a role">
    <SelectLabel>Account role</SelectLabel>
    <SelectTrigger>
      <SelectValue />
      <ChevronDown aria-hidden="true" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="viewer">Viewer</SelectItem>
      <SelectItem value="editor">Editor</SelectItem>
      <SelectItem value="admin">Administrator</SelectItem>
    </SelectContent>
  </Select>
</template>`,
  svelte: `<script lang="ts">
  import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "lesx/svelte";
  import { ChevronDown } from "@lucide/svelte";
  import "lesx/styles";
</script>

<Select placeholder="Choose a role">
  <SelectLabel>Account role</SelectLabel>
  <SelectTrigger>
    <SelectValue />
    <ChevronDown aria-hidden="true" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="viewer">Viewer</SelectItem>
    <SelectItem value="editor">Editor</SelectItem>
    <SelectItem value="admin">Administrator</SelectItem>
  </SelectContent>
</Select>`,
  web: `<script type="module">
  import "lesx/web/select";
  import "lesx/styles";
</script>

<ui-select placeholder="Choose a role">
  <ui-select-label>Account role</ui-select-label>
  <ui-select-trigger>
    <button type="button">
      <ui-select-value></ui-select-value>
      <!-- chevron-down svg -->
    </button>
  </ui-select-trigger>
  <ui-select-content hidden>
    <ui-select-item value="viewer">Viewer</ui-select-item>
    <ui-select-item value="editor">Editor</ui-select-item>
    <ui-select-item value="admin">Administrator</ui-select-item>
  </ui-select-content>
</ui-select>`,
};

export const tabs: Snippet = {
  react: `import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "lesx/react";
import "lesx/styles";

<Tabs defaultValue="summary">
  <TabsList aria-label="Order tabs">
    <TabsTab value="summary">Summary</TabsTab>
    <TabsTab value="history">History</TabsTab>
    <TabsIndicator />
  </TabsList>
  <TabsPanel value="summary">Your order is being prepared.</TabsPanel>
  <TabsPanel value="history">No earlier orders.</TabsPanel>
</Tabs>`,
  vue: `<script setup lang="ts">
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "lesx/vue";
import "lesx/styles";
</script>

<template>
  <Tabs default-value="summary">
    <TabsList aria-label="Order tabs">
      <TabsTab value="summary">Summary</TabsTab>
      <TabsTab value="history">History</TabsTab>
      <TabsIndicator />
    </TabsList>
    <TabsPanel value="summary">Your order is being prepared.</TabsPanel>
    <TabsPanel value="history">No earlier orders.</TabsPanel>
  </Tabs>
</template>`,
  svelte: `<script lang="ts">
  import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "lesx/svelte";
  import "lesx/styles";
</script>

<Tabs defaultValue="summary">
  <TabsList aria-label="Order tabs">
    <TabsTab value="summary">Summary</TabsTab>
    <TabsTab value="history">History</TabsTab>
    <TabsIndicator />
  </TabsList>
  <TabsPanel value="summary">Your order is being prepared.</TabsPanel>
  <TabsPanel value="history">No earlier orders.</TabsPanel>
</Tabs>`,
  web: `<script type="module">
  import "lesx/web/tabs";
  import "lesx/styles";
</script>

<ui-tabs default-value="summary">
  <ui-tabs-list aria-label="Order tabs">
    <ui-tabs-tab value="summary"><button type="button">Summary</button></ui-tabs-tab>
    <ui-tabs-tab value="history"><button type="button">History</button></ui-tabs-tab>
    <ui-tabs-indicator></ui-tabs-indicator>
  </ui-tabs-list>
  <ui-tabs-panel value="summary">Your order is being prepared.</ui-tabs-panel>
  <ui-tabs-panel value="history" hidden>No earlier orders.</ui-tabs-panel>
</ui-tabs>`,
};

export const tooltip: Snippet = {
  react: `import { Button, Tooltip, TooltipContent, TooltipTrigger } from "lesx/react";
import "lesx/styles";

<Tooltip>
  <TooltipTrigger render={<Button variant="quiet" />}>Tooltip</TooltipTrigger>
  <TooltipContent>This action is available from Settings.</TooltipContent>
</Tooltip>`,
  vue: `<script setup lang="ts">
import { Button, Tooltip, TooltipContent, TooltipTrigger } from "lesx/vue";
import "lesx/styles";
</script>

<template>
  <Tooltip>
    <TooltipTrigger>
      <template #render="{ props }">
        <Button v-bind="props" variant="quiet">Tooltip</Button>
      </template>
    </TooltipTrigger>
    <TooltipContent>This action is available from Settings.</TooltipContent>
  </Tooltip>
</template>`,
  svelte: `<script lang="ts">
  import { Button, Tooltip, TooltipContent, TooltipTrigger } from "lesx/svelte";
  import "lesx/styles";
</script>

<Tooltip>
  <TooltipTrigger>
    {#snippet render({ props })}
      <Button {...props} variant="quiet">Tooltip</Button>
    {/snippet}
  </TooltipTrigger>
  <TooltipContent>This action is available from Settings.</TooltipContent>
</Tooltip>`,
  web: `<script type="module">
  import "lesx/web/button";
  import "lesx/web/tooltip";
  import "lesx/styles";
</script>

<ui-tooltip>
  <ui-tooltip-trigger>
    <ui-button><button type="button" data-variant="quiet">Tooltip</button></ui-button>
  </ui-tooltip-trigger>
  <ui-tooltip-content side-offset="6" hidden>This action is available from Settings.</ui-tooltip-content>
</ui-tooltip>`,
};

export const menu: Snippet = {
  react: `import { Button, Menu, MenuContent, MenuItem, MenuTrigger } from "lesx/react";
import "lesx/styles";

<Menu onAction={(value) => console.log(value)}>
  <MenuTrigger render={<Button variant="quiet" />}>Account actions</MenuTrigger>
  <MenuContent>
    <MenuItem value="profile">Profile</MenuItem>
    <MenuItem value="settings">Settings</MenuItem>
  </MenuContent>
</Menu>`,
  vue: `<script setup lang="ts">
import { Button, Menu, MenuContent, MenuItem, MenuTrigger } from "lesx/vue";
import "lesx/styles";
</script>

<template>
  <Menu @action="(value) => console.log(value)">
    <MenuTrigger>
      <template #render="{ props }">
        <Button v-bind="props" variant="quiet">Account actions</Button>
      </template>
    </MenuTrigger>
    <MenuContent>
      <MenuItem value="profile">Profile</MenuItem>
      <MenuItem value="settings">Settings</MenuItem>
    </MenuContent>
  </Menu>
</template>`,
  svelte: `<script lang="ts">
  import { Button, Menu, MenuContent, MenuItem, MenuTrigger } from "lesx/svelte";
  import "lesx/styles";
</script>

<Menu onAction={(value) => console.log(value)}>
  <MenuTrigger>
    {#snippet render({ props })}
      <Button {...props} variant="quiet">Account actions</Button>
    {/snippet}
  </MenuTrigger>
  <MenuContent>
    <MenuItem value="profile">Profile</MenuItem>
    <MenuItem value="settings">Settings</MenuItem>
  </MenuContent>
</Menu>`,
  web: `<script type="module">
  import "lesx/web/button";
  import "lesx/web/menu";
  import "lesx/styles";
</script>

<ui-menu>
  <ui-menu-trigger>
    <ui-button><button type="button" data-variant="quiet">Account actions</button></ui-button>
  </ui-menu-trigger>
  <ui-menu-content hidden>
    <ui-menu-item value="profile">Profile</ui-menu-item>
    <ui-menu-item value="settings">Settings</ui-menu-item>
  </ui-menu-content>
</ui-menu>

<script type="module">
  document.querySelector("ui-menu").addEventListener("action", (event) => console.log(event.detail));
</script>`,
};

export const textarea: Snippet = {
  react: `import { Field, FieldLabel, Textarea } from "lesx/react";
import "lesx/styles";

<Field name="message">
  <FieldLabel>Message</FieldLabel>
  <Textarea rows={3} />
</Field>`,
  vue: `<script setup lang="ts">
import { Field, FieldLabel, Textarea } from "lesx/vue";
import "lesx/styles";
</script>

<template>
  <Field name="message">
    <FieldLabel>Message</FieldLabel>
    <Textarea :rows="3" />
  </Field>
</template>`,
  svelte: `<script lang="ts">
  import { Field, FieldLabel, Textarea } from "lesx/svelte";
  import "lesx/styles";
</script>

<Field name="message">
  <FieldLabel>Message</FieldLabel>
  <Textarea rows={3} />
</Field>`,
  web: `<script type="module">
  import "lesx/web/field";
  import "lesx/web/textarea";
  import "lesx/styles";
</script>

<ui-field name="message">
  <ui-field-label>Message</ui-field-label>
  <ui-textarea><textarea rows="3"></textarea></ui-textarea>
</ui-field>`,
};
