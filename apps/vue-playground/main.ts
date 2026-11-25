import { createApp, h } from "vue";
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
} from "lesx/vue";
import "lesx/styles";

createApp(() => [
  h("h1", "Lesx · Vue"),
  h("form", [
    h("label", { class: "lesx-checkbox-row" }, [
      h(Checkbox, { class: "lesx-checkbox", name: "updates" }),
      "Receive updates",
    ]),
    h(Field, { class: "lesx-field lesx-input-floating", name: "email" }, () => [
      h(FieldLabel, { class: "lesx-field-label" }, () => "Email"),
      h(Input, { class: "lesx-input", type: "email", placeholder: " " }),
    ]),
    h(Field, { class: "lesx-field", name: "message" }, () => [
      h(FieldLabel, { class: "lesx-field-label" }, () => "Message"),
      h(Textarea, { class: "lesx-textarea", rows: 3 }),
    ]),
    h(
      Field,
      { class: "lesx-switch-field", name: "alerts", "data-size": "lg" },
      () => [
        h(FieldLabel, { class: "lesx-switch-label" }, () => "Enable alerts"),
        h(Switch, { class: "lesx-switch-track" }, () =>
          h(SwitchThumb, { class: "lesx-switch-thumb" }),
        ),
      ],
    ),
    h(
      RadioGroup,
      {
        class: "lesx-radio-group",
        name: "delivery",
        "aria-label": "Delivery speed",
        defaultValue: "standard",
      },
      () =>
        ["Standard", "Express"].map((label) =>
          h("label", { class: "lesx-radio-row lesx-radio-card", key: label }, [
            h(
              Radio,
              { class: "lesx-radio-control", value: label.toLowerCase() },
              () => h(RadioIndicator, { class: "lesx-radio-mark" }),
            ),
            label,
          ]),
        ),
    ),
    h(
      Button,
      { type: "reset", variant: "outline", size: "lg" },
      () => "Reset preferences",
    ),
  ]),
  h(ButtonGroup, { label: "Item actions" }, () => [
    h(
      IconButton,
      { "aria-label": "Select item", size: "sm", variant: "quiet" },
      () => h("span", { "aria-hidden": true }, "✓"),
    ),
    h(Button, { variant: "danger", size: "sm" }, () => "Remove item"),
  ]),
  h(Tabs, { size: "lg", defaultValue: "overview" }, () => [
    h(
      TabsList,
      { class: "lesx-tabs-list", "aria-label": "Delivery views" },
      () => [
        h(
          TabsTab,
          { class: "lesx-tabs-tab", value: "overview" },
          () => "Overview",
        ),
        h(
          TabsTab,
          { class: "lesx-tabs-tab", value: "schedule" },
          () => "Schedule",
        ),
      ],
    ),
    h(TabsPanel, { value: "overview" }, () => "Delivery overview"),
    h(TabsPanel, { value: "schedule" }, () => "Delivery schedule"),
  ]),
  h(Accordion, { class: "lesx-accordion" }, () =>
    h(AccordionItem, { value: "delivery" }, () => [
      h(AccordionHeader, {}, () =>
        h(AccordionTrigger, {}, () => "Delivery information"),
      ),
      h(
        AccordionPanel,
        { class: "lesx-accordion-panel" },
        () => "Ships within three days.",
      ),
    ]),
  ),
  h(Chart, {
    label: "Delivery chart",
    data: { type: "bar", labels: ["Mon", "Tue"], values: [3, 5], height: 140 },
  }),
]).mount("#app");
