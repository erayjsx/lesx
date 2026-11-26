import type { ChartData, ChartSelectDetail } from "@lesx/core";
// @ts-expect-error The Plotly geo distribution does not ship type declarations.
import plotly from "plotly.js-geo-dist-min";

type Point = {
  pointNumber: number;
  customdata?: number;
  location?: string;
  z?: number;
  text?: string;
  lon?: number;
  lat?: number;
};
type Projection = { rotation?: { lon?: number; lat?: number }; scale?: number };
type Plot = HTMLDivElement & {
  on(
    event: "plotly_click",
    handler: (event: { points: Point[] }) => void,
  ): void;
  layout?: { geo?: { projection?: Projection } };
};

const Plotly = plotly as {
  react(
    plot: Plot,
    data: object[],
    layout: object,
    config: object,
  ): Promise<Plot>;
  relayout(plot: Plot, layout: object): Promise<Plot>;
  purge(plot: Plot): void;
  Plots: { resize(plot: Plot): Promise<unknown> };
};

function figure(host: HTMLElement, data: ChartData) {
  const style = getComputedStyle(host);
  const token = (name: string) =>
    style.getPropertyValue(`--lesx-color-${name}`).trim();
  const foreground = token("foreground");
  const muted = token("muted");
  const surface = token("surface");
  const border = token("border");
  const font = { family: style.fontFamily, color: foreground };
  const geo = { bgcolor: "transparent", showframe: false };
  const layout = { paper_bgcolor: "transparent", font, dragmode: "pan" };

  if (data.type === "globe") {
    const [lon, lat] = data.globe?.center ?? [0, 0];
    const points = data.globe?.points ?? [];
    const coordinates = new Map(
      points.map((point) => [point.name, point.coordinates]),
    );
    const segments = (data.globe?.connections ?? []).flatMap(([from, to]) => {
      const start = coordinates.get(from);
      const end = coordinates.get(to);
      return start && end ? [start, end, null] : [];
    });
    const marker = {
      size: 10,
      color: data.colors?.[0] ?? "#2563eb",
      line: { width: 1.5, color: "#fff" },
    };
    return {
      traces: [
        ...(segments.length
          ? [
              {
                type: "scattergeo",
                mode: "lines",
                lon: segments.map((point) => point?.[0] ?? null),
                lat: segments.map((point) => point?.[1] ?? null),
                line: { width: 1.75, color: data.colors?.[1] ?? "#3b82f6" },
                hoverinfo: "skip",
              },
            ]
          : []),
        {
          type: "scattergeo",
          mode: "markers",
          marker,
          lon: points.map(({ coordinates }) => coordinates[0]),
          lat: points.map(({ coordinates }) => coordinates[1]),
          text: points.map(({ name }) => name),
          hovertemplate: "%{text}<extra></extra>",
        },
      ],
      layout: {
        ...layout,
        showlegend: false,
        uirevision: `${lon},${lat}`,
        margin: { t: 10, l: 10, r: 10, b: 10 },
        geo: {
          ...geo,
          showframe: true,
          framecolor: muted,
          framewidth: 1,
          projection: { type: "orthographic", rotation: { lon, lat } },
          showland: true,
          landcolor: token("control"),
          showocean: true,
          oceancolor: surface,
          showcoastlines: true,
          coastlinecolor: muted,
          coastlinewidth: 0.55,
          showcountries: false,
          lonaxis: { showgrid: true, gridcolor: border, dtick: 30 },
          lataxis: { showgrid: true, gridcolor: border, dtick: 30 },
        },
      },
    };
  }

  const map = data.map;
  const numberFormat = new Intl.NumberFormat(undefined, data.numberFormat);
  const format = data.format ?? ((value: number) => numberFormat.format(value));
  const values = data.series?.[0]?.values ?? data.values;
  const regions = (data.labels ?? []).flatMap((name, index) => {
    const value = values?.[index];
    return typeof value === "number" && Number.isFinite(value)
      ? [{ name, value, index }]
      : [];
  });
  const bounds = regions.reduce<[number, number]>(
    ([min, max], { value }) => [Math.min(min, value), Math.max(max, value)],
    [Infinity, -Infinity],
  );
  const min = data.min ?? (regions.length ? bounds[0] : 0);
  const max = data.max ?? (bounds[1] > min ? bounds[1] : min + 1);
  const palette =
    data.colors?.length && data.colors.length > 1
      ? data.colors
      : ["#dbeafe", data.colors?.[0] ?? "#1d4ed8"];
  const featureName = map?.nameProperty ?? "name";
  const measured = new Set(regions.map(({ name }) => name));
  const features = (
    map?.geoJSON as
      { features?: { properties?: Record<string, unknown> }[] } | undefined
  )?.features;
  const missing = Array.isArray(features)
    ? features.flatMap((feature) => {
        const name = feature?.properties?.[featureName];
        return typeof name === "string" && !measured.has(name) ? [name] : [];
      })
    : [];
  const trace = {
    type: "choropleth",
    geojson: map?.geoJSON,
    featureidkey: `properties.${featureName}`,
    marker: { line: { color: surface, width: 1.2 } },
  };
  return {
    traces: map
      ? [
          {
            ...trace,
            locations: missing,
            z: missing.map(() => 0),
            showscale: false,
            colorscale: [
              [0, token("control")],
              [1, token("control")],
            ],
            hovertemplate: "%{location}<br>No data<extra></extra>",
          },
          {
            ...trace,
            locations: regions.map(({ name }) => name),
            z: regions.map(({ value }) => value),
            customdata: regions.map(({ index }) => index),
            text: regions.map(({ value }) => format(value)),
            zmin: min,
            zmax: max,
            colorscale: palette.map((color, index) => [
              index / (palette.length - 1),
              color,
            ]),
            colorbar: {
              orientation: "h",
              x: 0.5,
              xanchor: "center",
              y: 0,
              yanchor: "bottom",
              thickness: 8,
              len: 0.62,
              outlinewidth: 0,
              tickfont: { color: muted },
              ticktext: [format(min), format(max)],
              tickvals: [min, max],
            },
            hovertemplate: "%{location}<br>%{text}<extra></extra>",
          },
        ]
      : [],
    layout: {
      ...layout,
      uirevision: map?.name,
      margin: { t: 12, l: 12, r: 12, b: 8 },
      geo: {
        ...geo,
        showland: false,
        showlakes: false,
        showcoastlines: false,
        showcountries: false,
        showocean: false,
        fitbounds: "geojson",
        domain: { y: [0.16, 1] },
        projection: { type: "mercator" },
      },
    },
  };
}

export function createGeoChart(host: HTMLElement, element: HTMLDivElement) {
  const plot = element as Plot;
  let pending: ChartData | undefined;
  let drawing = false;
  let destroyed = false;
  let initialized = false;

  async function draw() {
    drawing = true;
    try {
      while (pending && !destroyed) {
        const data = pending;
        pending = undefined;
        const { traces, layout } = figure(host, data);
        await Plotly.react(plot, traces, layout, {
          displayModeBar: false,
          scrollZoom: false,
          ...(data.topojsonURL ? { topojsonURL: data.topojsonURL } : {}),
        });
        if (!initialized && !destroyed) {
          initialized = true;
          plot.on("plotly_click", ({ points: [point] }) => {
            if (
              !point ||
              (point.location === undefined
                ? point.lon === undefined
                : typeof point.customdata !== "number")
            )
              return;
            const detail: ChartSelectDetail = {
              name: point.location ?? point.text ?? "",
              value:
                point.location === undefined ? [point.lon, point.lat] : point.z,
              index: point.customdata ?? point.pointNumber,
              series: "",
            };
            host.dispatchEvent(
              new CustomEvent("chart-select", { detail, bubbles: true }),
            );
          });
        }
      }
    } catch (error) {
      if (!destroyed)
        host.dispatchEvent(new CustomEvent("chart-error", { detail: error }));
    } finally {
      drawing = false;
      if (destroyed) Plotly.purge(plot);
      else if (pending) void draw();
    }
  }

  plot.addEventListener("keydown", (event) => {
    const projection = plot.layout?.geo?.projection;
    if (!projection) return;
    let { lon = 0, lat = 0 } = projection.rotation ?? {};
    let scale = projection.scale ?? 1;
    switch (event.key) {
      case "ArrowLeft":
        lon -= 15;
        break;
      case "ArrowRight":
        lon += 15;
        break;
      case "ArrowUp":
        lat = Math.min(lat + 15, 90);
        break;
      case "ArrowDown":
        lat = Math.max(lat - 15, -90);
        break;
      case "+":
      case "=":
        scale = Math.min(scale * 1.2, 6);
        break;
      case "-":
        scale = Math.max(scale / 1.2, 0.5);
        break;
      default:
        return;
    }
    event.preventDefault();
    void Plotly.relayout(plot, {
      "geo.projection.rotation.lon": lon,
      "geo.projection.rotation.lat": lat,
      "geo.projection.scale": scale,
    });
  });

  return {
    render(data: ChartData) {
      pending = data;
      if (!drawing) void draw();
    },
    resize() {
      if (initialized && !drawing)
        void Plotly.Plots.resize(plot).catch(() => {});
    },
    destroy() {
      destroyed = true;
      if (!drawing) Plotly.purge(plot);
      plot.remove();
    },
  };
}
