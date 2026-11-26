import { same, type Snippet } from "./util";

const icon = (name: string): Snippet => ({ react: `<${name} aria-hidden />`, vue: `<${name} aria-hidden="true" />`, svelte: `<${name} aria-hidden="true" />`, web: `<svg aria-hidden="true"><!-- ${name.toLowerCase()} icon --></svg>` });
const lucide: Snippet = { react: "lucide-react", vue: "lucide-vue-next", svelte: "@lucide/svelte", web: "" };

export const inputSizes = same(["Input"], `<Input data-size="sm" placeholder="Size sm" />
<Input placeholder="Size md" />
<Input data-size="lg" placeholder="Size lg" />`, `<script type="module">
  import "lesx-ui/web/input";
  import "lesx-ui/styles";
</script>

<ui-input><input data-size="sm" placeholder="Size sm" /></ui-input>
<ui-input><input placeholder="Size md" /></ui-input>
<ui-input><input data-size="lg" placeholder="Size lg" /></ui-input>`);

export const inputVariants = same(["Input"], `<Input placeholder="Outline" />
<Input data-variant="filled" placeholder="Filled" />
<Input data-variant="underline" placeholder="Underline" />`, `<ui-input><input placeholder="Outline" /></ui-input>
<ui-input><input data-variant="filled" placeholder="Filled" /></ui-input>
<ui-input><input data-variant="underline" placeholder="Underline" /></ui-input>`);

const group = (fw: keyof Snippet) => `<InputGroup>
  ${icon("Search")[fw]}
  <Input placeholder="Search components" />
  <InputClear aria-label="Clear search">${icon("X")[fw]}</InputClear>
</InputGroup>

<InputGroup data-variant="filled" data-size="lg">
  ${icon("Mail")[fw]}
  <Input type="email" placeholder="you@example.com" />
</InputGroup>`;
const groupBase = same(["Input", "InputClear", "InputGroup"], "", `<script type="module">
  import "lesx-ui/web/input";
  import "lesx-ui/styles";
</script>

<ui-input-group>
  ${icon("Search").web}
  <ui-input><input placeholder="Search components" /></ui-input>
  <ui-input-clear><button type="button" aria-label="Clear search">${icon("X").web}</button></ui-input-clear>
</ui-input-group>

<ui-input-group data-variant="filled" data-size="lg">
  ${icon("Mail").web}
  <ui-input><input type="email" placeholder="you@example.com" /></ui-input>
</ui-input-group>`);
export const inputGroup: Snippet = {
  react: groupBase.react.replace('import "lesx-ui/styles";', `import { Mail, Search, X } from "${lucide.react}";\nimport "lesx-ui/styles";`) + group("react"),
  vue: groupBase.vue.replace('import "lesx-ui/styles";', `import { Mail, Search, X } from "${lucide.vue}";\nimport "lesx-ui/styles";`).replace("<template>\n\n</template>", `<template>\n${group("vue").replace(/^/gm, "  ")}\n</template>`),
  svelte: groupBase.svelte.replace('import "lesx-ui/styles";', `import { Mail, Search, X } from "${lucide.svelte}";\n  import "lesx-ui/styles";`) + group("svelte"),
  web: groupBase.web,
};

const states = same(["Field", "FieldError", "FieldLabel", "Input"], `<Field name="handle" invalid>
  <FieldLabel>Username</FieldLabel>
  <Input defaultValue="ab" aria-invalid="true" />
  <FieldError match>Use at least 3 characters.</FieldError>
</Field>

<Input placeholder="Disabled" disabled />`, `<script type="module">
  import "lesx-ui/web/field";
  import "lesx-ui/web/input";
  import "lesx-ui/styles";
</script>

<ui-field name="handle" invalid>
  <ui-field-label>Username</ui-field-label>
  <ui-input><input value="ab" aria-invalid="true" /></ui-input>
  <ui-field-error match>Use at least 3 characters.</ui-field-error>
</ui-field>

<ui-input><input placeholder="Disabled" disabled /></ui-input>`);

const labelled = (style: string, name: string, label: string, type = "") => same(["Field", "FieldLabel", "Input"], `<Field name="${name}" data-label="${style}">
  <FieldLabel>${label}</FieldLabel>
  <Input${type} placeholder=" " />
</Field>`, `<ui-field name="${name}" data-label="${style}">
  <ui-field-label>${label}</ui-field-label>
  <ui-input><input${type} placeholder=" " /></ui-input>
</ui-field>`);
export const inputFloating = labelled("floating", "email", "Email", ' type="email"');
export const inputNotched = labelled("notched", "name", "Full name");
export const inputStates: Snippet = { ...states, vue: states.vue.replace('defaultValue="ab"', 'model-value="ab"'), svelte: states.svelte.replace('defaultValue="ab"', 'value="ab"') };
