export interface ChartData {
  type: "line" | "area" | "bar" | "horizontal-bar" | "donut";
  labels: readonly string[];
  values: readonly number[];
  colors?: readonly string[];
  height?: number;
}
