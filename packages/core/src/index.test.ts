import { describe, expect, test } from "bun:test";
import {
  alertTones,
  avatarSizes,
  buttonDefaults,
  controlSizes,
  inputVariants,
  progressPercent,
  skeletonStyle,
  sliderPercent,
} from "./index.js";

describe("@lesx/core", () => {
  test("progressPercent clamps valid values and handles indeterminate", () => {
    expect(progressPercent(undefined)).toBeUndefined();
    expect(progressPercent(null)).toBeUndefined();
    expect(progressPercent(Number.NaN)).toBeUndefined();
    expect(progressPercent(50, 0)).toBeUndefined();
    expect(progressPercent(-10, 100)).toBe(0);
    expect(progressPercent(50, 100)).toBe(50);
    expect(progressPercent(150, 100)).toBe(100);
    expect(progressPercent(25, 50)).toBe(50);
  });

  test("skeletonStyle formats pixel numbers and CSS strings", () => {
    expect(skeletonStyle({ width: 120, height: 16 })).toEqual({
      width: "120px",
      height: "16px",
    });
    expect(skeletonStyle({ width: "100%", height: "2rem" })).toEqual({
      width: "100%",
      height: "2rem",
    });
    expect(skeletonStyle({})).toEqual({});
  });

  test("sliderPercent computes clamped percentage strings", () => {
    expect(sliderPercent(40, 0, 100)).toBe("40%");
    expect(sliderPercent(5, 0, 10)).toBe("50%");
    expect(sliderPercent(-10, 0, 100)).toBe("0%");
    expect(sliderPercent(200, 0, 100)).toBe("100%");
    expect(sliderPercent(50, 50, 50)).toBe("0%");
  });

  test("exports consistent design system defaults and enums", () => {
    expect(buttonDefaults).toEqual({ variant: "primary", size: "md" });
    expect(controlSizes).toEqual(["sm", "md", "lg"]);
    expect(inputVariants).toEqual(["outline", "filled", "underline"]);
    expect(alertTones).toEqual(["neutral", "info", "success", "warning", "danger"]);
    expect(avatarSizes).toEqual(["xs", "sm", "md", "lg", "xl"]);
  });
});
