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
  | "sparkline";

/** One series. Its `type` lets a line ride on a bar chart (mixed charts). */
export interface ChartSeries {
  name: string;
  /**
   * Numbers for category charts; [x, y] pairs for scatter; [open, close, low, high] for candlestick;
   * [x, y, value] for heatmap (x and y are label indexes).
   */
  values: readonly (number | readonly number[])[];
  color?: string;
  type?: "line" | "area" | "bar";
}

export interface ChartData {
  type: ChartType;
  /** Category names along the axis (or the slices of a pie, the axes of a radar). */
  labels?: readonly string[];
  /** Shorthand for a single series. */
  values?: readonly (number | readonly number[])[];
  /** Several series; they replace `values`. */
  series?: readonly ChartSeries[];
  /** Heatmap: the names along the vertical axis. */
  rows?: readonly string[];
  colors?: readonly string[];
  /** Height in pixels. Defaults to 240 (48 for a sparkline). */
  height?: number;
  /** Stack the series of a bar or area chart. */
  stacked?: boolean;
  /** Curve lines. Defaults to true. */
  smooth?: boolean;
  /** Show the legend; defaults to on when there is more than one series. */
  legend?: boolean | "top" | "bottom";
  /** Show the axes and their grid lines. Defaults to true (false for a sparkline). */
  axes?: boolean;
  /** Lowest and highest value of the value axis, or a gauge's range. */
  min?: number;
  max?: number;
  /** Formats values in tooltips and on the value axis, like (v) => `${v} ms`. */
  format?: (value: number) => string;
  /** Animate changes. Defaults to true, and to off for reduced motion. */
  animation?: boolean;
  /** "svg" draws small charts more crisply; "canvas" (default) is faster with lots of data. */
  renderer?: "canvas" | "svg";
  /** Raw ECharts options, merged over the generated ones, for anything not covered here. */
  options?: Record<string, unknown>;
}

/** Detail of the `chart-select` event: the point that was clicked. */
export interface ChartSelectDetail {
  series: string;
  name: string;
  value: unknown;
  index: number;
}
