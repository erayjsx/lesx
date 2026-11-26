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
  Avatar,
  AvatarGroup,
  Alert,
  Progress,
  Separator,
  Kbd,
  Breadcrumb,
  BreadcrumbItem,
  Slider,
  Spinner,
} from "lesx-ui/react";
import "lesx-ui/styles";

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
      <p>
        Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to search
      </p>
      <Breadcrumb>
        <BreadcrumbItem>
          <a href="#home">Home</a>
        </BreadcrumbItem>
        <BreadcrumbItem current>Settings</BreadcrumbItem>
      </Breadcrumb>
      <Slider aria-label="Volume" min={0} max={100} defaultValue={40} />
      <Spinner tone="primary" label="Syncing" />
    </section>
  </>,
);
