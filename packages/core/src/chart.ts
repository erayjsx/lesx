export type ChartType =
  | "line"
  | "area"
  | "bar"
  | "horizontal-bar"
  | "donut"
  | "pie"
  | "radar"
  | "scatter"
  | "heatmap"
  | "candlestick"
  | "gauge"
  | "sparkline"
  | "choropleth"
  | "globe"
  | "treemap";

/** A treemap node: a leaf has a value, a group has children (its value is their sum). */
export interface ChartNode {
  name: string;
  value?: number;
  children?: readonly ChartNode[];
  color?: string;
}

/** One series. Its `type` lets a line ride on a bar chart (mixed charts). */
export interface ChartSeries {
  name: string;
  /**
   * Numbers for category charts; [x, y] pairs for scatter; [open, close, low, high] for candlestick;
   * [x, y, value] for heatmap (x and y are label indexes). Use null for a missing line or area point.
   */
  values: readonly (number | readonly number[] | null)[];
  color?: string;
  type?: "line" | "area" | "bar";
  /** Stroke pattern for line and area series. */
  stroke?: "solid" | "dashed" | "dotted";
}

export interface ChartData {
  type: ChartType;
  /** Category names along the axis (or the slices of a pie, the axes of a radar). */
  labels?: readonly string[];
  /** Shorthand for a single series. */
  values?: ChartSeries["values"];
  /** Several series; they replace `values`. */
  series?: readonly ChartSeries[];
  /** Treemap: nested nodes. Without it, `labels` and `values` make a flat treemap. */
  tree?: readonly ChartNode[];
  /** Heatmap: the names along the vertical axis. */
  rows?: readonly string[];
  /** Choropleth geometry. Labels match the specified feature property (defaults to name). */
  map?: { name: string; geoJSON: object; nameProperty?: string };
  /** Optional directory URL for Plotly's world_110m.json geographical boundaries. */
  topojsonURL?: string;
  /** Globe orientation and named points at [longitude, latitude]. */
  globe?: {
    center?: readonly [longitude: number, latitude: number];
    points?: readonly { name: string; coordinates: readonly [longitude: number, latitude: number] }[];
    /** Connect pairs of named points. Pairs with an unknown name are skipped. */
    connections?: readonly (readonly [from: string, to: string])[];
  };
  colors?: readonly string[];
  /** Height in pixels. Defaults to 240 (48 for a sparkline). */
  height?: number;
  /** Stack the series of a bar or area chart. */
  stacked?: boolean;
  /** Curve lines. Defaults to true. */
  smooth?: boolean;
  /** Connect line and area segments across missing (null) points. Defaults to false. */
  connectNulls?: boolean;
  /** Draw steps at the start, middle or end of each interval instead of interpolating. */
  step?: "start" | "middle" | "end";
  /** Show the legend; defaults to on when there is more than one series. */
  legend?: boolean | "top" | "bottom";
  /** Show the axes and their grid lines. Defaults to true (false for a sparkline). */
  axes?: boolean;
  /** Lowest and highest value of the value axis, or a gauge's range. */
  min?: number;
  max?: number;
  /** Formats values in tooltips, on the value axis and on labels, like (v) => `${v} ms`. */
  format?: (value: number) => string;
  /**
   * The same, as plain data (handy in HTML or JSON): Intl.NumberFormat options such as
   * { style: "currency", currency: "USD" }, { notation: "compact" } or { style: "percent" }.
   */
  numberFormat?: Intl.NumberFormatOptions;
  /** Animate changes. Defaults to true, and to off for reduced motion. */
  animation?: boolean;
  /** "svg" draws small charts more crisply; "canvas" (default) is faster with lots of data. */
  renderer?: "canvas" | "svg";
  /** Heading shown above the chart. */
  title?: string;
  /** A line under the title. */
  description?: string;
  /** A headline figure beside the title, like "$48,210". */
  value?: string;
  /** Change against the previous period in percent; shown as a green or red badge. */
  change?: number;
  /**
   * Range filters in the chart's toolbar, like [{ label: "7D", last: 7 }, { label: "All" }].
   * Choosing one keeps the last `last` points (all when omitted) and fires `chart-filter`.
   */
  filters?: readonly ChartFilter[];
  /** Index of the filter selected at first. Defaults to the last one. */
  filter?: number;
  /** Let people zoom into a range: "slider" adds a handle bar, "inside" uses wheel and drag, true both. */
  zoom?: boolean | "slider" | "inside";
  /** Horizontal reference lines, like a target or a limit. */
  reference?: readonly { value: number; label?: string; color?: string }[];
  /** Candlestick appearance and optional closing-price overlay. */
  candles?: { hollow?: boolean; upColor?: string; downColor?: string; closeLine?: boolean };
  /** Use a half circle for pie and donut charts. */
  semicircle?: boolean;
  /** Print values on bars or percentage shares inside pie and donut slices. */
  showValues?: boolean;
  /** Raw ECharts options, merged over the generated ones, for anything not covered here. */
  options?: Record<string, unknown>;
}

export interface ChartFilter {
  label: string;
  /** Keep only the last this-many points. Omit to show everything. */
  last?: number;
  /** Skip this many trailing points before taking the window (for a previous period). */
  offset?: number;
  /** Headline figure and change while this filter is chosen; they replace the chart's own. */
  value?: string;
  change?: number;
}

/** Detail of the `chart-filter` event. */
export interface ChartFilterDetail {
  index: number;
  filter: ChartFilter;
}

/** Detail of the `chart-select` event: the point that was clicked. */
export interface ChartSelectDetail {
  series: string;
  name: string;
  value: unknown;
  index: number;
}
