const textOrder = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });

function sortValue(cell: HTMLTableCellElement, numeric: boolean) {
  const text = (cell.dataset.sortValue ?? cell.textContent ?? "").trim();
  if (!text) return null;
  if (!numeric) return text;
  const value = Number(text);
  return Number.isFinite(value) ? value : null;
}

if (typeof customElements !== "undefined" && !customElements.get("lesx-table")) {
  class LesxTable extends HTMLElement {
    private originalOrder = new WeakMap<HTMLTableSectionElement, HTMLTableRowElement[]>();

    connectedCallback() {
      this.classList.add("lesx-table-wrap");
      this.addEventListener("click", this.sort);
    }

    disconnectedCallback() {
      this.removeEventListener("click", this.sort);
    }

    private sort = (event: MouseEvent) => {
      const button = event.target instanceof Element
        ? event.target.closest<HTMLButtonElement>("button[data-sort]")
        : null;
      const heading = button?.closest<HTMLTableCellElement>("th");
      const table = heading?.closest("table");

      if (!button || !heading || !table?.tHead?.contains(heading) || table.closest("lesx-table") !== this) return;
      if (heading.colSpan !== 1 || table.tHead.rows.length !== 1) return;

      const previous = heading.getAttribute("aria-sort");
      const reset = previous === "descending";
      const descending = previous === "ascending";
      const numeric = button.dataset.sort === "number";
      const column = heading.cellIndex;
      const sortedHeaders = table.tHead.querySelectorAll("[aria-sort]");
      for (const header of sortedHeaders) {
        header.removeAttribute("aria-sort");
      }
      if (!reset) heading.setAttribute("aria-sort", descending ? "descending" : "ascending");

      for (const body of table.tBodies) {
        const rows = Array.from(body.rows);
        if (!sortedHeaders.length || !this.originalOrder.has(body)) {
          this.originalOrder.set(body, rows.slice());
        }
        const orderByRow = new Map(this.originalOrder.get(body)?.map((row, index) => [row, index]));
        if (body.querySelector('td[rowspan]:not([rowspan="1"]), th[rowspan]:not([rowspan="1"])')) continue;
        // Group headings and empty-state rows stay in their existing slots.
        const sortable = rows.flatMap((row, index) => {
          const cells = Array.from(row.cells);
          return cells[column] && cells.every((cell) => cell.colSpan === 1 && cell.rowSpan === 1)
            ? [{ row, index, value: sortValue(cells[column], numeric) }]
            : [];
        });
        const slots = sortable.map(({ index }) => index);
        sortable.sort((a, b) => {
          if (reset) {
            return (orderByRow.get(a.row) ?? rows.length + orderByRow.size) -
              (orderByRow.get(b.row) ?? rows.length + orderByRow.size);
          }
          // Empty and invalid values stay at the end in either direction.
          if (a.value === null) return b.value === null ? 0 : 1;
          if (b.value === null) return -1;
          const order = typeof a.value === "number" && typeof b.value === "number"
            ? a.value - b.value
            : textOrder.compare(String(a.value), String(b.value));
          return descending ? -order : order;
        });
        slots.forEach((index, position) => { rows[index] = sortable[position]!.row; });
        rows.forEach((row, index) => {
          if (body.rows[index] !== row) body.insertBefore(row, body.rows[index] ?? null);
        });
        if (reset) this.originalOrder.delete(body);
      }
    };
  }

  customElements.define("lesx-table", LesxTable);
}
