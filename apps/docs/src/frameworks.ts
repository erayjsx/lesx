import { siHtml5, siReact, siSvelte, siVuedotjs } from "simple-icons";

export const frameworks = [
  ["react", "React"],
  ["vue", "Vue"],
  ["svelte", "Svelte"],
  ["web", "HTML"],
] as const;

export type Framework = (typeof frameworks)[number][0];

/** Brand marks from simple-icons, in each brand's color. */
const mark = ({ path, hex }: { path: string; hex: string }) =>
  `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="#${hex}"><path d="${path}"/></svg>`;

export const frameworkIcons: Record<Framework, string> = {
  react: mark(siReact),
  vue: mark(siVuedotjs),
  svelte: mark(siSvelte),
  web: mark(siHtml5),
};
