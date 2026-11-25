type Variants = Record<string, Record<string, string>>;
type Selection<V extends Variants> = {
  [K in keyof V]?: Extract<keyof V[K], string>;
};
type Classes = string | undefined;

export function recipe<const V extends Variants>(config: {
  base: string;
  variants: V;
  defaultVariants?: Selection<V>;
  compoundVariants?: ReadonlyArray<{ when: Selection<V>; className: string }>;
}) {
  return (selection?: Selection<V>, className?: Classes): string => {
    const keys = Object.keys(config.variants) as (keyof V & string)[];
    const valueFor = (key: keyof V) =>
      selection?.[key] ?? config.defaultVariants?.[key];
    const variants = keys.map((key) => {
      const value = valueFor(key);
      const choices = config.variants[key];
      return choices && value !== undefined && Object.hasOwn(choices, value)
        ? choices[value]
        : undefined;
    });
    const compounds =
      config.compoundVariants
        ?.filter(({ when }) =>
          keys.every(
            (key) => when[key] === undefined || when[key] === valueFor(key),
          ),
        )
        .map(({ className }) => className) ?? [];
    return [config.base, ...variants, ...compounds, className]
      .filter(Boolean)
      .join(" ");
  };
}
