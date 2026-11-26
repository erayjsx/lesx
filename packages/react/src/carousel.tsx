import { Carousel as UiCarousel } from "@ui-sdk/react/carousel";
import type { ComponentProps, CSSProperties } from "react";

export {
  CarouselContent, CarouselIndicator, CarouselIndicatorGroup, CarouselItem,
  CarouselNext, CarouselPlayToggle, CarouselPrevious, CarouselViewport, createCarouselController,
} from "@ui-sdk/react/carousel";

export type CarouselEffect = "slide" | "fade" | "scale";

/** ui-sdk's Carousel with the Lesx look applied: pick an `effect`, and slide widths follow `slidesPerPage`. */
export function Carousel({ effect, slidesPerPage = 1, style, ...props }: ComponentProps<typeof UiCarousel> & { effect?: CarouselEffect }) {
  const perView = typeof slidesPerPage === "number" ? slidesPerPage : 1;
  return (
    <UiCarousel
      {...props}
      slidesPerPage={slidesPerPage}
      data-effect={effect ?? (perView > 1 ? "multi" : undefined)}
      style={(state) => ({
        "--lesx-carousel-per-view": perView,
        ...(typeof style === "function" ? style(state) : style),
      }) as CSSProperties}
    />
  );
}
