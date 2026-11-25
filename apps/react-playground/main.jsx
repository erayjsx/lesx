import React from "react";
import { createRoot } from "react-dom/client";
import {
  Button,
  Checkbox,
  Field,
  FieldLabel,
  Input,
  Textarea,
  Switch,
  SwitchThumb,
  Radio,
  RadioGroup,
  RadioIndicator,
  IconButton,
  ButtonGroup,
  Tabs,
  TabsList,
  TabsTab,
  TabsPanel,
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  Chart,
} from "lesx/react";
import "lesx/styles";

createRoot(document.querySelector("#app")).render(
  <>
    <h1>Lesx · React</h1>
    <form>
      <label className="lesx-checkbox-row">
        <Checkbox className="lesx-checkbox" name="updates" />
        Receive updates
      </label>
      <Field className="lesx-field lesx-input-floating" name="email">
        <FieldLabel className="lesx-field-label">Email</FieldLabel>
        <Input className="lesx-input" type="email" placeholder=" " />
      </Field>
      <Field className="lesx-field" name="message">
        <FieldLabel className="lesx-field-label">Message</FieldLabel>
        <Textarea className="lesx-textarea" rows={3} />
      </Field>
      <Field className="lesx-switch-field" name="alerts" data-size="lg">
        <FieldLabel className="lesx-switch-label">Enable alerts</FieldLabel>
        <Switch className="lesx-switch-track">
          <SwitchThumb className="lesx-switch-thumb" />
        </Switch>
      </Field>
      <RadioGroup
        className="lesx-radio-group"
        name="delivery"
        aria-label="Delivery speed"
        defaultValue="standard"
      >
        {["Standard", "Express"].map((label) => (
          <label className="lesx-radio-row lesx-radio-card" key={label}>
            <Radio className="lesx-radio-control" value={label.toLowerCase()}>
              <RadioIndicator className="lesx-radio-mark" />
            </Radio>
            {label}
          </label>
        ))}
      </RadioGroup>
      <Button type="reset" variant="outline" size="lg">
        Reset preferences
      </Button>
    </form>
    <ButtonGroup label="Item actions">
      <IconButton aria-label="Select item" size="sm" variant="quiet">
        <span aria-hidden="true">✓</span>
      </IconButton>
      <Button variant="danger" size="sm">
        Remove item
      </Button>
    </ButtonGroup>
    <Tabs size="lg" defaultValue="overview">
      <TabsList className="lesx-tabs-list" aria-label="Delivery views">
        <TabsTab className="lesx-tabs-tab" value="overview">
          Overview
        </TabsTab>
        <TabsTab className="lesx-tabs-tab" value="schedule">
          Schedule
        </TabsTab>
      </TabsList>
      <TabsPanel value="overview">Delivery overview</TabsPanel>
      <TabsPanel value="schedule">Delivery schedule</TabsPanel>
    </Tabs>
    <Accordion className="lesx-accordion">
      <AccordionItem value="delivery">
        <AccordionHeader>
          <AccordionTrigger>Delivery information</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel className="lesx-accordion-panel">
          Ships within three days.
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
    <Chart
      label="Delivery chart"
      data={{
        type: "bar",
        labels: ["Mon", "Tue"],
        values: [3, 5],
        height: 140,
      }}
    />
  </>,
);
