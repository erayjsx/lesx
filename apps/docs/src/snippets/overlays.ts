import type { Framework } from "../frameworks";
import type { Snippet } from "./util";

const fws: Framework[] = ["react", "vue", "svelte", "web"];
const pad = (text: string, by: string) => text.split("\n").map((l) => (l ? by + l : l)).join("\n");

/** A part rendered as a Lesx Button: ui-sdk's `render` in each framework's syntax. */
export function asButton(fw: Framework, part: string, text: string, attrs = "", button = "") {
  const b = button ? ` ${button}` : "";
  const a = attrs ? ` ${attrs}` : "";
  const web = `ui-${part.replace(/[A-Z]/g, (c, i) => (i ? "-" : "") + c.toLowerCase())}`;
  switch (fw) {
    case "react": return `<${part}${a} render={<Button${b} />}>${text}</${part}>`;
    case "vue": return `<${part}${a}>\n  <template #render="{ props }"><Button v-bind="props"${b}>${text}</Button></template>\n</${part}>`;
    case "svelte": return `<${part}${a}>\n  {#snippet render({ props })}<Button {...props}${b}>${text}</Button>{/snippet}\n</${part}>`;
    case "web": {
      // Inside a part, the native button carries the look through data-variant.
      const data = (button || 'variant="primary"').replace(/variant=/, "data-variant=").replace(/size=/, "data-size=");
      return `<${web}${a}><button type="button" ${data}>${text}</button></${web}>`;
    }
  }
}

/** Wraps markup with each framework's imports. `body` gets the framework and returns its markup. */
export function build(names: string[], webImports: string[], body: (fw: Framework) => string, script: Partial<Record<Framework, string>> = {}): Snippet {

  const out = {} as Snippet;
  for (const fw of fws) {
    const markup = body(fw);
    const used = names.filter((n) => new RegExp(`<${n}[\\s>/]`).test(markup)).join(", ");
    const extra = script[fw] ? `\n${script[fw]}` : "";
    out[fw] =
      fw === "react" ? `import { ${used} } from "lesx/react";\nimport "lesx/styles";${extra}\n\n${markup}`
      : fw === "vue" ? `<script setup lang="ts">\nimport { ${used} } from "lesx/vue";\nimport "lesx/styles";${extra}\n</script>\n\n<template>\n${pad(markup, "  ")}\n</template>`
      : fw === "svelte" ? `<script lang="ts">\n  import { ${used} } from "lesx/svelte";\n  import "lesx/styles";${extra ? pad(extra, "  ") : ""}\n</script>\n\n${markup}`
      : `<script type="module">\n${webImports.map((m) => `  import "lesx/web/${m}";`).join("\n")}\n  import "lesx/styles";${extra ? pad(extra, "  ") : ""}\n</script>\n\n${markup}`;
  }
  return out;
}

const tag = (fw: Framework, part: string) => (fw === "web" ? `ui-${part.replace(/[A-Z]/g, (c, i) => (i ? "-" : "") + c.toLowerCase())}` : part);
/** <Part>text</Part> in JSX-style frameworks, <ui-part>text</ui-part> in HTML. */
const el = (fw: Framework, part: string, inner: string, attrs = "") => `<${tag(fw, part)}${attrs ? " " + attrs : ""}>${inner}</${tag(fw, part)}>`;

// --- Dialog
const dialogNames = ["Button", "Dialog", "DialogBackdrop", "DialogClose", "DialogContent", "DialogDescription", "DialogTitle", "DialogTrigger"];
const dialog = (opts: { presentation?: string; trigger: [string, string?]; title: string; text: string; cancel?: string; confirm: [string, string?]; closeButton?: boolean; media?: boolean; listen?: boolean }) =>
  (fw: Framework) => {
    const listen = !opts.listen ? ""
      : fw === "vue" ? ` @open-change="(open, { returnValue }) => { if (!open && returnValue === 'confirm') apply() }"`
      : fw === "web" ? ""
      : ` onOpenChange={(open, { returnValue }) => { if (!open && returnValue === "confirm") apply(); }}`;
    const root = (opts.presentation ? ` presentation="${opts.presentation}"` : "") + listen;
    const content = [
      opts.closeButton === false ? (fw === "vue" ? ' :close-button="false"' : fw === "web" ? "" : " closeButton={false}") : "",
      opts.media ? (fw === "web" ? ' data-variant="media"' : ' variant="media"') : "",
      fw === "web" ? " hidden" : "",
    ].join("");
    const copy = `${el(fw, "DialogTitle", opts.title)}\n${el(fw, "DialogDescription", opts.text)}`;
    const head = opts.media ? `<header>\n  <img src="/artwork.png" alt="" />\n${pad(copy, "  ")}\n</header>` : copy;
    const actions = [
      opts.cancel ? asButton(fw, "DialogClose", opts.cancel, "", 'variant="quiet"') : "",
      asButton(fw, "DialogClose", opts.confirm[0], 'value="confirm"', opts.confirm[1] ?? ""),
    ].filter(Boolean).join("\n");
    const web = fw !== "web" ? ""
      : opts.listen ? `\n\n<script type="module">\n  document.querySelector("ui-dialog").addEventListener("openchange", (event) => {\n    if (!event.detail.open && event.detail.returnValue === "confirm") apply();\n  });\n</script>`
      : "";
    return `<${tag(fw, "Dialog")}${root}>
${pad(asButton(fw, "DialogTrigger", opts.trigger[0], "", opts.trigger[1] ?? 'variant="quiet"'), "  ")}
  ${fw === "web" ? "<ui-dialog-backdrop hidden></ui-dialog-backdrop>" : "<DialogBackdrop />"}
  <${tag(fw, "DialogContent")}${content}>
${pad(head, "    ")}
    <footer>
${pad(actions, "      ")}
    </footer>
  </${tag(fw, "DialogContent")}>
</${tag(fw, "Dialog")}>${web}`;
  };

export const dialogUsage = build(dialogNames, ["dialog"], dialog({ trigger: ["Open dialog"], title: "Edit profile", text: "Changes are saved to your account.", cancel: "Cancel", confirm: ["Save"] }));
export const dialogSheet = build(dialogNames, ["dialog"], dialog({ presentation: "auto", trigger: ["Open on a phone"], title: "Edit profile", text: "On a phone this opens as a bottom sheet with a grab handle.", cancel: "Cancel", confirm: ["Save"] }));
export const dialogNoClose = build(dialogNames, ["dialog"], dialog({ trigger: ["No close button"], title: "Edit profile", text: "Use the actions to close it.", cancel: "Cancel", confirm: ["Save"], closeButton: false }));
export const dialogConfirm = build(dialogNames, ["dialog"], dialog({ presentation: "auto", trigger: ["Confirm dialog"], title: "Apply preferences?", text: "Your account will use these settings.", cancel: "Cancel", confirm: ["Apply"], listen: true }));
export const dialogDanger = build(dialogNames, ["dialog"], dialog({ presentation: "auto", trigger: ["Delete project", 'variant="danger-quiet"'], title: "Delete this project?", text: "This can't be undone.", cancel: "Cancel", confirm: ["Delete", 'variant="danger"'] }));
export const dialogMedia = build(dialogNames, ["dialog"], dialog({ presentation: "auto", trigger: ["Image dialog"], title: "LegosX 2.3.3 is here", text: "Explore the updated watch party and 60 FPS playback.", cancel: "Cancel", confirm: ["Get started"], media: true }));

// --- Popup: PopupContent lays out an optional img, a header (title + description) and a footer.
const popupNames = ["Button", "Popup", "PopoverClose", "PopoverDescription", "PopoverTitle", "PopoverTrigger", "PopupContent"];
const popup = (opts: { trigger?: string; position?: string; title: string; text: string; image?: boolean; actions?: [string, string?][]; rootAttrs?: Partial<Record<Framework, string>> }) =>
  (fw: Framework) => {
    const pos = opts.position ? (fw === "web" ? ` data-position="${opts.position}" inline` : ` position="${opts.position}"`) : "";
    const content = fw === "web" ? `ui-popover-content${pos}${opts.trigger ? ' side="bottom" align="start" side-offset="8" hidden' : ""}` : `PopupContent${pos}${opts.trigger ? (fw === "vue" ? ' side="bottom" align="start" :side-offset="8"' : ' side="bottom" align="start" sideOffset={8}') : ""}`;
    const close = fw === "web" ? `\n  <ui-popover-close><button type="button" data-variant="quiet" data-size="sm" aria-label="Close"><!-- x icon --></button></ui-popover-close>` : "";
    const img = opts.image ? `\n  <img src="/artwork.png" alt="" />` : "";
    const head = `\n  <header>\n    ${el(fw, "PopoverTitle", opts.title)}\n    ${el(fw, "PopoverDescription", opts.text)}\n  </header>`;
    const foot = opts.actions ? `\n  <footer>\n${pad(opts.actions.map(([t, v]) => asButton(fw, "PopoverClose", t, "", v ?? "")).join("\n"), "    ")}\n  </footer>` : "";
    const panel = `<${content}>${close}${img}${head}${foot}\n</${content.split(" ")[0]}>`;
    const trigger = opts.trigger ? asButton(fw, "PopoverTrigger", opts.trigger, "", 'variant="quiet"') + "\n" : "";
    const root = fw === "web" ? "ui-popover" : "Popup";
    return `<${root}${opts.rootAttrs?.[fw] ?? ""}>\n${pad(trigger + panel, "  ")}\n</${root}>`;
  };
const popupWebImports = ["popover"];

export const popupInfo = build(popupNames, popupWebImports, popup({ trigger: "Show details", title: "Quick information", text: "This panel opens beside its trigger and closes on an outside click or Escape." }));
export const popupSidebar = build(popupNames, popupWebImports, popup({
  position: "sidebar-footer", title: "Installation guide", text: "Add Lesx to your project.", actions: [["Open installation", 'variant="quiet"']],
  rootAttrs: { react: " defaultOpen dismissible={false}", vue: ' default-open :dismissible="false"', svelte: " defaultOpen dismissible={false}", web: ' default-open dismissible="false"' },
}));
export const popupLeft = build(popupNames, popupWebImports, popup({
  position: "content-left", title: "Save your changes?", text: "Your edits stay on this device until you save them.", actions: [["Later", 'variant="quiet"'], ["Save"]],
  rootAttrs: { react: " defaultOpen dismissible={false}", vue: ' default-open :dismissible="false"', svelte: " defaultOpen dismissible={false}", web: ' default-open dismissible="false"' },
}));
export const popupRight = build(popupNames, popupWebImports, popup({
  position: "content-right", title: "Workspace", text: "Manage your projects in one place.", image: true, actions: [["Cancel", 'variant="quiet"'], ["Get started"]],
  rootAttrs: { react: " defaultOpen dismissible={false}", vue: ' default-open :dismissible="false"', svelte: " defaultOpen dismissible={false}", web: ' default-open dismissible="false"' },
}));

// --- Toast: place the Toaster once, then call toast() from anywhere.
const toastCall = `toast({
  title: "Preferences saved",
  description: "Your changes are ready to use.",
})`;
export const toastUsage: Snippet = {
  react: `import { Button, Toaster, toast } from "lesx/react";
import "lesx/styles";

export function App() {
  return (
    <>
      <Button variant="quiet" onClick={() => ${pad(toastCall, "      ").trimStart()}}>
        Show toast
      </Button>
      <Toaster />
    </>
  );
}`,
  vue: `<script setup lang="ts">
import { Button, Toaster, toast } from "lesx/vue";
import "lesx/styles";

const save = () => ${toastCall};
</script>

<template>
  <Button variant="quiet" @click="save">Show toast</Button>
  <Toaster />
</template>`,
  svelte: `<script lang="ts">
  import { Button, Toaster, toast } from "lesx/svelte";
  import "lesx/styles";

  const save = () => ${pad(toastCall, "  ").trimStart()};
</script>

<Button variant="quiet" onclick={save}>Show toast</Button>
<Toaster />`,
  web: `<script type="module">
  import { toast } from "lesx/web/toast";
  import "lesx/styles";

  document.querySelector("#save").addEventListener("click", () => ${pad(toastCall, "  ").trimStart()});
</script>

<ui-button><button type="button" id="save" data-variant="quiet">Show toast</button></ui-button>
<!-- Once per page: the styled toast stack. -->
<lesx-toaster></lesx-toaster>`,
};

/** The same toast() call in every framework; only the import differs. */
const toastOnly = (call: string): Snippet => ({
  react: `import { toast } from "lesx/react";\n\n${call};`,
  vue: `import { toast } from "lesx/vue";\n\n${call};`,
  svelte: `import { toast } from "lesx/svelte";\n\n${call};`,
  web: `import { toast } from "lesx/web/toast";\n\n${call};`,
});
export const toastActions = toastOnly(`toast({
  title: "File deleted",
  description: "report-q3.pdf was moved to the trash.",
  action: { label: "Undo", onAction: () => restoreFile() },
  cancel: { label: "Close" },
})`);
export const toastPersistent = toastOnly(`toast({
  title: "Update available",
  description: "Restart to install version 2.4.",
  duration: Infinity,
  action: { label: "Restart", onAction: restart },
})`);
