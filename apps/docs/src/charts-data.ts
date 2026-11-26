// Deterministic sample data for the chart docs, shaped like real product metrics.

/** A small seeded random generator, so every build draws the same "random" data. */
function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

const day = (offset: number) => new Date(Date.UTC(2026, 7, 28 + offset)).toLocaleDateString("en", { month: "short", day: "numeric", timeZone: "UTC" });

/** The last 90 days, as "Aug 28"…"Nov 25". */
export const days = Array.from({ length: 90 }, (_, i) => day(i));

/** Daily revenue in dollars: a weekly rhythm, a slow climb and some noise. */
export const revenue = (() => {
  const r = rng(7);
  return days.map((_, i) => Math.round(1400 + i * 9 + Math.sin((i / 7) * Math.PI * 2) * 180 + (r() - 0.5) * 260));
})();

/** Daily sessions by channel. */
export const channels = (() => {
  const r = rng(11);
  const wave = (i: number, base: number, amp: number, growth: number) => Math.round(base + i * growth + Math.sin((i / 7) * Math.PI * 2) * amp + (r() - 0.5) * amp);
  return {
    search: days.map((_, i) => wave(i, 4200, 600, 14)),
    direct: days.map((_, i) => wave(i, 2600, 300, 6)),
    social: days.map((_, i) => wave(i, 1500, 500, 11)),
    email: days.map((_, i) => wave(i, 700, 180, 2)),
  };
})();

/** API latency percentiles in ms over the last 48 hours. */
export const hours = Array.from({ length: 48 }, (_, i) => `${String(i % 24).padStart(2, "0")}:00`);
export const latency = (() => {
  const r = rng(3);
  const p50 = hours.map((_, i) => Math.round(90 + Math.sin((i / 24) * Math.PI * 2) * 18 + r() * 12));
  return { p50, p95: p50.map((v, i) => Math.round(v * 2.1 + (i === 31 ? 260 : 0) + r() * 30)) };
})();

export const sum = (values: readonly number[]) => values.reduce((a, b) => a + b, 0);
export const money = (value: number) => `$${value.toLocaleString("en")}`;
export const change = (values: readonly number[], window: number) => {
  const now = sum(values.slice(-window));
  const before = sum(values.slice(-window * 2, -window));
  return Math.round(((now - before) / before) * 1000) / 10;
};
