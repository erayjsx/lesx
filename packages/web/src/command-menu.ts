import "./dialog.js";
import { commandFooter, commandSearchIcon } from "@lesx/styles";

export * from "./command.js";

// <lesx-command-panel> goes inside a ui-dialog, next to its trigger. It draws the panel (search
// field, results, keyboard hints) and moves the ui-command-group / ui-command-item children
// written inside it into the result list.
if (typeof customElements !== "undefined" && !customElements.get("lesx-command-panel")) {
  customElements.define(
    "lesx-command-panel",
    class extends HTMLElement {
      connectedCallback() {
        if (this.querySelector(":scope > ui-dialog-content")) return;
        const items = [...this.childNodes];
        const label = this.getAttribute("label") ?? "Commands";
        this.style.display = "contents";
        this.innerHTML = `
          <ui-dialog-backdrop class="lesx-dialog-backdrop" hidden></ui-dialog-backdrop>
          <ui-dialog-content class="lesx-dialog lesx-command-panel" initial-focus=".lesx-command-input" hidden>
            <ui-dialog-title class="lesx-command-sr-only"></ui-dialog-title>
            <ui-command class="lesx-command">
              <div class="lesx-command-heading">
                <span class="lesx-command-search-icon">${commandSearchIcon}</span>
                <ui-command-input><input class="lesx-command-input" /></ui-command-input>
                <ui-dialog-close><button type="button" class="lesx-kbd" aria-label="Close">esc</button></ui-dialog-close>
              </div>
              <ui-command-empty class="lesx-command-empty"></ui-command-empty>
              <ui-command-list class="lesx-command-list"></ui-command-list>
              ${this.hasAttribute("no-footer") ? "" : `<div class="lesx-command-footer" aria-hidden="true">${commandFooter}</div>`}
            </ui-command>
          </ui-dialog-content>`;
        this.querySelector("ui-dialog-title")!.textContent = label;
        const input = this.querySelector("input")!;
        input.placeholder = this.getAttribute("placeholder") ?? "What are you searching for?";
        input.setAttribute("aria-label", label);
        this.querySelector("ui-command-empty")!.textContent = this.getAttribute("empty") ?? "No results found.";
        this.querySelector("ui-command-list")!.append(...items);
      }
    },
  );
}
