<script lang="ts">
  import { Button, Checkbox, Field, FieldLabel, Input, Textarea, Switch, SwitchThumb, Radio, RadioGroup, RadioIndicator, IconButton, ButtonGroup, Tabs, TabsList, TabsTab, TabsPanel, Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger, Chart, Avatar, AvatarGroup, Alert, Progress, Separator, Kbd, Breadcrumb, BreadcrumbItem, Slider, Spinner } from "lesx-ui/svelte";
</script>

<h1>Lesx · Svelte</h1>
<form>
  <label class="lesx-checkbox-row">
    <Checkbox class="lesx-checkbox" name="updates" />
    Receive updates
  </label>
  <Field class="lesx-field lesx-input-floating" name="email">
    <FieldLabel class="lesx-field-label">Email</FieldLabel>
    <Input class="lesx-input" type="email" placeholder=" " />
  </Field>
  <Field class="lesx-field" name="message">
    <FieldLabel class="lesx-field-label">Message</FieldLabel>
    <Textarea class="lesx-textarea" rows={3} />
  </Field>
  <Field class="lesx-switch-field" name="alerts" data-size="lg">
    <FieldLabel class="lesx-switch-label">Enable alerts</FieldLabel>
    <Switch class="lesx-switch-track">
      <SwitchThumb class="lesx-switch-thumb" />
    </Switch>
  </Field>
  <RadioGroup class="lesx-radio-group" name="delivery" aria-label="Delivery speed" defaultValue="standard">
    {#each ["Standard", "Express"] as label (label)}
      <label class="lesx-radio-row lesx-radio-card">
        <Radio class="lesx-radio-control" value={label.toLowerCase()}>
          <RadioIndicator class="lesx-radio-mark" />
        </Radio>
        {label}
      </label>
    {/each}
  </RadioGroup>
  <Button type="reset" variant="outline" size="lg">Reset preferences</Button>
</form>

<ButtonGroup label="Item actions">
  <IconButton aria-label="Select item" size="sm" variant="quiet"><span aria-hidden="true">✓</span></IconButton>
  <Button variant="danger" size="sm">Remove item</Button>
</ButtonGroup>


<Tabs size="lg" defaultValue="overview">
  <TabsList class="lesx-tabs-list" aria-label="Delivery views">
    <TabsTab class="lesx-tabs-tab" value="overview">Overview</TabsTab>
    <TabsTab class="lesx-tabs-tab" value="schedule">Schedule</TabsTab>
  </TabsList>
  <TabsPanel value="overview">Delivery overview</TabsPanel>
  <TabsPanel value="schedule">Delivery schedule</TabsPanel>
</Tabs>

<Accordion class="lesx-accordion">
  <AccordionItem value="delivery">
    <AccordionHeader><AccordionTrigger>Delivery information</AccordionTrigger></AccordionHeader>
    <AccordionPanel class="lesx-accordion-panel">Ships within three days.</AccordionPanel>
  </AccordionItem>
</Accordion>
<Chart label="Delivery chart" data={{ type: "bar", labels: ["Mon", "Tue"], values: [3, 5], height: 140 }} />
<section aria-label="New primitives">
  <AvatarGroup aria-label="Team members">
    <Avatar alt="Ada Lovelace" fallback="AL" status="online" />
    <Avatar alt="Grace Hopper" fallback="GH" size="lg" shape="square" />
  </AvatarGroup>
  <Alert tone="warning" title="Scheduled maintenance">
    Systems will be briefly offline at midnight.
  </Alert>
  <Progress aria-label="Upload progress" value={65} tone="success" />
  <Separator label="or" />
  <p>Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to search</p>
  <Breadcrumb>
    <BreadcrumbItem><a href="#home">Home</a></BreadcrumbItem>
    <BreadcrumbItem current>Settings</BreadcrumbItem>
  </Breadcrumb>
  <Slider aria-label="Volume" min={0} max={100} value={40} />
  <Spinner tone="primary" label="Syncing" />
</section>
