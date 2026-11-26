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
      const data = (/variant=/.test(button) ? button : `variant="primary" ${button}`.trim()).replace(/variant=/, "data-variant=").replace(/size=/, "data-size=");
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
      fw === "react" ? `import { ${used} } from "lesx-ui/react";\nimport "lesx-ui/styles";${extra}\n\n${markup}`
      : fw === "vue" ? `<script setup lang="ts">\nimport { ${used} } from "lesx-ui/vue";\nimport "lesx-ui/styles";${extra}\n</script>\n\n<template>\n${pad(markup, "  ")}\n</template>`
      : fw === "svelte" ? `<script lang="ts">\n  import { ${used} } from "lesx-ui/svelte";\n  import "lesx-ui/styles";${extra ? pad(extra, "  ") : ""}\n</script>\n\n${markup}`
      : `<script type="module">\n${webImports.map((m) => `  import "lesx-ui/web/${m}";`).join("\n")}\n  import "lesx-ui/styles";${extra ? pad(extra, "  ") : ""}\n</script>\n\n${markup}`;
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
  react: `import { Button, Toaster, toast } from "lesx-ui/react";
import "lesx-ui/styles";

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
import { Button, Toaster, toast } from "lesx-ui/vue";
import "lesx-ui/styles";

const save = () => ${toastCall};
</script>

<template>
  <Button variant="quiet" @click="save">Show toast</Button>
  <Toaster />
</template>`,
  svelte: `<script lang="ts">
  import { Button, Toaster, toast } from "lesx-ui/svelte";
  import "lesx-ui/styles";

  const save = () => ${pad(toastCall, "  ").trimStart()};
</script>

<Button variant="quiet" onclick={save}>Show toast</Button>
<Toaster />`,
  web: `<script type="module">
  import { toast } from "lesx-ui/web/toast";
  import "lesx-ui/styles";

  document.querySelector("#save").addEventListener("click", () => ${pad(toastCall, "  ").trimStart()});
</script>

<ui-button><button type="button" id="save" data-variant="quiet">Show toast</button></ui-button>
<!-- Once per page: the styled toast stack. -->
<lesx-toaster></lesx-toaster>`,
};

/** The same toast() call in every framework; only the import differs. */
const toastOnly = (call: string): Snippet => ({
  react: `import { toast } from "lesx-ui/react";\n\n${call};`,
  vue: `import { toast } from "lesx-ui/vue";\n\n${call};`,
  svelte: `import { toast } from "lesx-ui/svelte";\n\n${call};`,
  web: `import { toast } from "lesx-ui/web/toast";\n\n${call};`,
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

// --- Dropdown: a menu-styled panel for custom content. An hr separates, a footer holds actions.
const dropdownNames = ["Button", "Dropdown", "DropdownClose", "DropdownContent", "DropdownDescription", "DropdownTitle", "DropdownTrigger", "Input"];
const dropdown = (trigger: string, inner: (fw: Framework) => string, actions: [string, string][]) => (fw: Framework) => {
  const content = fw === "web" ? 'ui-popover-content side-offset="6" hidden' : fw === "vue" ? 'DropdownContent :side-offset="6"' : "DropdownContent sideOffset={6}";
  const btn = (t: string, v: string) => fw === "web" ? asButton(fw, "PopoverClose", t, "", v) : asButton(fw, "DropdownClose", t, "", v);
  const foot = `<footer>\n${pad(actions.map(([t, v]) => btn(t, v)).join("\n"), "  ")}\n</footer>`;
  const trig = fw === "web" ? asButton(fw, "PopoverTrigger", trigger, "", 'variant="quiet"') : asButton(fw, "DropdownTrigger", trigger, "", 'variant="quiet"');
  return `<${fw === "web" ? "ui-popover" : "Dropdown"}>
${pad(trig, "  ")}
  <${content}>
${pad(inner(fw) + "\n" + foot, "    ")}
  </${content.split(" ")[0]}>
</${fw === "web" ? "ui-popover" : "Dropdown"}>`.replace(/<(\/?)Dropdown(Title|Description)>/g, (m, s, n) => (fw === "web" ? `<${s}ui-popover-${n.toLowerCase()}>` : m));
};
export const dropdownUsage = build(dropdownNames, ["dropdown"], dropdown("Account",
  () => `<DropdownTitle>Ada Lovelace</DropdownTitle>\n<DropdownDescription>ada@example.com · Pro plan</DropdownDescription>\n<hr />`,
  [["Sign out", 'variant="quiet" size="sm"'], ["Upgrade", 'size="sm"']]));
export const dropdownForm = build(dropdownNames, ["dropdown", "input"], dropdown("Share",
  (fw) => `<DropdownTitle>Share this page</DropdownTitle>\n<DropdownDescription>Anyone with the link can view it.</DropdownDescription>\n${
    fw === "web" ? '<ui-input><input readonly value="https://lesx.dev/p/8f2a" aria-label="Page link" /></ui-input>'
    : fw === "vue" ? '<Input readonly model-value="https://lesx.dev/p/8f2a" aria-label="Page link" />'
    : fw === "svelte" ? '<Input readonly value="https://lesx.dev/p/8f2a" aria-label="Page link" />'
    : '<Input readOnly defaultValue="https://lesx.dev/p/8f2a" aria-label="Page link" />'}`,
  [["Cancel", 'variant="quiet" size="sm"'], ["Copy link", 'size="sm"']]));

// --- ContextMenu: a Menu opened from any area with right-click, long-press or Shift+F10.
const contextItems = (fw: Framework) => {
  const item = (v: string, t: string) => el(fw, "MenuItem", t, `value="${v}"`);
  const sep = fw === "web" ? "<ui-menu-separator></ui-menu-separator>" : "<MenuSeparator />";
  return [item("copy", "Copy"), item("paste", "Paste"), item("rename", "Rename"), sep, item("delete", "Delete")].join("\n");
};
export const contextMenu = build(["ContextMenu", "MenuContent", "MenuContextTrigger", "MenuItem", "MenuSeparator"], ["context-menu"], (fw) => {
  const on = fw === "vue" ? ' @action="run"' : fw === "web" ? "" : " onAction={run}";
  const root = fw === "web" ? "ui-menu" : "ContextMenu";
  const trigger = fw === "web" ? '<ui-menu-context-trigger tabindex="0">' : "<MenuContextTrigger>";
  return `<${root}${on}>
  ${trigger}
    <!-- any area: a canvas, a file list, a card -->
  </${fw === "web" ? "ui-menu-context-trigger" : "MenuContextTrigger"}>
  <${fw === "web" ? "ui-menu-content hidden" : "MenuContent"}>
${pad(contextItems(fw), "    ")}
  </${fw === "web" ? "ui-menu-content" : "MenuContent"}>
</${root}>${fw === "web" ? `\n\n<script type="module">\n  document.querySelector("ui-menu").addEventListener("action", (event) => run(event.detail));\n</script>` : ""}`;
});

// --- NavigationMenu: triggers that open panels of links.
export const navigationMenu = build(["NavigationMenu", "NavigationMenuContent", "NavigationMenuItem", "NavigationMenuLink", "NavigationMenuList", "NavigationMenuTrigger"], ["navigation-menu"], (fw) => {
  const t = (p: string) => tag(fw, p);
  const chevron = fw === "react" ? "<ChevronDown aria-hidden />" : fw === "web" ? "<!-- chevron-down svg -->" : '<ChevronDown aria-hidden="true" />';
  const trigger = fw === "web" ? `<ui-navigation-menu-trigger><button type="button">Guides <span aria-hidden="true">${chevron}</span></button></ui-navigation-menu-trigger>` : `<NavigationMenuTrigger>Guides <span>${chevron}</span></NavigationMenuTrigger>`;
  const link = (href: string, label: string, hint: string) => fw === "web"
    ? `<li><ui-navigation-menu-link><a href="${href}">${label}<small>${hint}</small></a></ui-navigation-menu-link></li>`
    : `<li><NavigationMenuLink href="${href}">${label}<small>${hint}</small></NavigationMenuLink></li>`;
  const content = fw === "web" ? 'ui-navigation-menu-content align="start" side-offset="6" hidden' : fw === "vue" ? 'NavigationMenuContent align="start" :side-offset="6"' : "NavigationMenuContent align=\"start\" sideOffset={6}";
  return `<${t("NavigationMenu")} aria-label="Documentation">
  <${t("NavigationMenuList")}>
    <${t("NavigationMenuItem")} value="guides">
      ${trigger}
      <${content}>
        <ul>
          ${link("/guides/installation/", "Install Lesx", "Choose a package manager")}
          ${link("/customization/theming/", "Theming", "Customize the design tokens")}
        </ul>
      </${t("NavigationMenuContent")}>
    </${t("NavigationMenuItem")}>
  </${t("NavigationMenuList")}>
</${t("NavigationMenu")}>`;
}, { react: 'import { ChevronDown } from "lucide-react";', vue: 'import { ChevronDown } from "lucide-vue-next";', svelte: 'import { ChevronDown } from "@lucide/svelte";' });

export const navigationLinks = build(["Nav"], [], (fw) => `<${fw === "web" ? 'nav class="lesx-navigation-menu"' : "Nav"} aria-label="Documentation">
  <a href="/guides/installation/" aria-current="page">Install</a>
  <a href="/preview/">Components</a>
</${fw === "web" ? "nav" : "Nav"}>`);

// --- Sheet: a bottom sheet. A header holds the title, a footer the actions; the rest is body.
const sheet = (opts: { snap?: string; resizable?: boolean; blur?: boolean }) => (fw: Framework) => {
  const snap = !opts.snap ? "" : fw === "web" ? ` snap-points="${opts.snap.replace(/ /g, "")}"` : fw === "vue" ? ` :snap-points="[${opts.snap}]"` : ` snapPoints={[${opts.snap}]}`;
  const content = fw === "web" ? "" : [opts.resizable ? " resizable" : "", opts.blur ? ' backdrop="blur"' : ""].join("");
  const body = `<header>
  ${el(fw, fw === "web" ? "DrawerTitle" : "SheetTitle", "Workspace menu")}
  ${el(fw, fw === "web" ? "DrawerDescription" : "SheetDescription", "Browse workspace settings.")}
</header>
<p>${opts.resizable ? "Drag the handle to resize the panel." : "Swipe down to close the panel."}</p>
<footer>
${pad(asButton(fw, fw === "web" ? "DrawerClose" : "SheetClose", "Close sheet", "", 'variant="quiet"'), "  ")}
</footer>`;
  if (fw === "web") {
    return `<ui-drawer side="bottom" modal driver="pointer"${snap}${opts.blur ? ' data-backdrop="blur"' : ""}>
${pad(asButton(fw, "DrawerTrigger", "Open sheet", "", 'variant="quiet"'), "  ")}
  <ui-drawer-backdrop hidden></ui-drawer-backdrop>
  <ui-drawer-content hidden>${opts.resizable ? '\n    <ui-drawer-handle><button type="button" aria-label="Resize sheet"></button></ui-drawer-handle>' : ""}
${pad(body, "    ")}
  </ui-drawer-content>
</ui-drawer>`;
  }
  return `<Sheet${snap}>
${pad(asButton(fw, "SheetTrigger", "Open sheet", "", 'variant="quiet"'), "  ")}
  <SheetContent${content}>
${pad(body, "    ")}
  </SheetContent>
</Sheet>`;
};
const sheetNames = ["Button", "Sheet", "SheetClose", "SheetContent", "SheetDescription", "SheetTitle", "SheetTrigger"];
export const sheetUsage = build(sheetNames, ["sheet"], sheet({ snap: "0.35, 0.6, 0.8", resizable: true }));
export const sheetCompact = build(sheetNames, ["sheet"], sheet({ snap: "0.35" }));
export const sheetBlur = build(sheetNames, ["sheet"], sheet({ blur: true }));

// --- CommandMenu: CommandMenuContent draws the search field, results and hints; write the items.
export const commandMenu = build(["Button", "CommandGroup", "CommandGroupLabel", "CommandItem", "CommandMenu", "CommandMenuContent", "CommandMenuTrigger"], ["command-menu"], (fw) => {
  const t = (p: string) => tag(fw, p);
  const item = (value: string, title: string, text: string, ic: string) => {
    const svg = fw === "web" ? `<svg aria-hidden="true"><!-- ${ic.toLowerCase()} icon --></svg>` : fw === "react" ? `<${ic} aria-hidden />` : `<${ic} aria-hidden="true" />`;
    return `<${t("CommandItem")} value="${value}">${svg}${title}<small>${text}</small></${t("CommandItem")}>`;
  };
  const group = `<${t("CommandGroup")}>
  <${t("CommandGroupLabel")}>Suggested</${t("CommandGroupLabel")}>
  ${item("introduction", "Introduction", "An open-source UI kit.", "FileText")}
  ${item("theming", "Theming", "Colors, radius and dark mode.", "Palette")}
</${t("CommandGroup")}>`;
  if (fw === "web") {
    return `<ui-dialog presentation="auto" close-on-outside-press>
  <ui-dialog-trigger><button type="button" data-variant="quiet">Command menu</button></ui-dialog-trigger>
  <!-- Draws the search field, results and keyboard hints around your items. -->
  <lesx-command-panel placeholder="What are you searching for?">
${pad(group, "    ")}
  </lesx-command-panel>
</ui-dialog>

<script type="module">
  document.querySelector("ui-command").addEventListener("action", (event) => open(event.detail));
</script>`;
  }
  const on = fw === "vue" ? ' @action="open"' : " onAction={open}";
  const outside = fw === "vue" ? " close-on-outside-press" : " closeOnOutsidePress";
  return `<CommandMenu presentation="auto"${outside}>
${pad(asButton(fw, "CommandMenuTrigger", "Command menu", "", 'variant="quiet"'), "  ")}
  <CommandMenuContent${on}>
${pad(group, "    ")}
  </CommandMenuContent>
</CommandMenu>`;
}, { react: 'import { FileText, Palette } from "lucide-react";', vue: 'import { FileText, Palette } from "lucide-vue-next";', svelte: 'import { FileText, Palette } from "@lucide/svelte";' });
