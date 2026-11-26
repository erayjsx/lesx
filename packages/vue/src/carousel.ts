import { Carousel as UiCarousel } from "@ui-sdk/vue/carousel";
import { defineComponent, h, type PropType } from "vue";

export {
  CarouselContent, CarouselIndicator, CarouselIndicatorGroup, CarouselItem,
  CarouselNext, CarouselPlayToggle, CarouselPrevious, CarouselViewport, createCarouselController,
} from "@ui-sdk/vue/carousel";

export type CarouselEffect = "slide" | "fade" | "scale";

/** ui-sdk's Carousel with the Lesx look applied: pick an `effect`, and slide widths follow `slidesPerPage`. */
export const Carousel = defineComponent({
  name: "LesxCarousel",
  inheritAttrs: false,
  props: {
    effect: String as PropType<CarouselEffect>,
    slidesPerPage: { type: Number, default: 1 },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiCarousel as never,
        {
          ...attrs,
          slidesPerPage: props.slidesPerPage,
          "data-effect": props.effect ?? (props.slidesPerPage > 1 ? "multi" : undefined),
          style: [{ "--lesx-carousel-per-view": props.slidesPerPage }, attrs.style],
        },
        slots,
      );
  },
});
