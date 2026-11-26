<script lang="ts">
  import { Carousel } from "@ui-sdk/svelte/carousel";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof Carousel> & { effect?: "slide" | "fade" | "scale" };
  let { effect, slidesPerPage = 1, style, ...props }: Props = $props();
  const perView = $derived(typeof slidesPerPage === "number" ? slidesPerPage : 1);
</script>

<Carousel
  {...props}
  {slidesPerPage}
  data-effect={effect ?? (perView > 1 ? "multi" : undefined)}
  style={`--lesx-carousel-per-view: ${perView};${style ?? ""}`}
/>
