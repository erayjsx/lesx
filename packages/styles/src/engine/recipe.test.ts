import { expect, test } from "bun:test";
import { recipe } from "./recipe.js";

test("uses defaults, lets callers override variants, and matches compounds", () => {
  const classes = recipe({
    base: "button",
    variants: {
      size: { sm: "small", lg: "large" },
      tone: { danger: "danger" },
    },
    defaultVariants: { size: "sm" },
    compoundVariants: [
      { when: { size: "lg", tone: "danger" }, className: "large-danger" },
    ],
  });

  expect(classes()).toBe("button small");
  expect(classes({ size: "lg", tone: "danger" }, "custom")).toBe(
    "button large danger large-danger custom",
  );
});
