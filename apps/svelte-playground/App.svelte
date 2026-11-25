<script lang="ts">
  import { Button, Checkbox, Field, FieldLabel, Input, Textarea, Switch, SwitchThumb, Radio, RadioGroup, RadioIndicator, IconButton, ButtonGroup, Tabs, TabsList, TabsTab, TabsPanel, Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger, Chart } from "lesx/svelte";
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
