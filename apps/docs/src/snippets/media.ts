import type { Framework } from "../frameworks";
import { build } from "./overlays";

const pad = (text: string, by: string) => text.split("\n").map((l) => (l ? by + l : l)).join("\n");
const icons = { react: 'import { ChevronLeft, ChevronRight } from "lucide-react";', vue: 'import { ChevronLeft, ChevronRight } from "lucide-vue-next";', svelte: 'import { ChevronLeft, ChevronRight } from "@lucide/svelte";' };
const slides = 'const slides = [{ title: "Discover", image: "/discover.jpg" }, { title: "Studio", image: "/studio.jpg" }, { title: "Travel", image: "/travel.jpg" }];';

/** The carousel's markup in each framework. `attrs` go on the root, e.g. effect="fade" loop. */
const carousel = (attrs: Partial<Record<Framework, string>>, arrows = true) => (fw: Framework) => {
  const a = attrs[fw] ? ` ${attrs[fw]}` : "";
  if (fw === "web") {
    return `<ui-carousel${a} aria-label="Featured collections">
${arrows ? '  <ui-carousel-previous><button type="button" aria-label="Previous slide"><!-- chevron-left svg --></button></ui-carousel-previous>\n' : ""}  <ui-carousel-viewport>
    <ui-carousel-content>
      <ui-carousel-item><img src="/discover.jpg" alt="Discover" /></ui-carousel-item>
      <ui-carousel-item><img src="/studio.jpg" alt="Studio" /></ui-carousel-item>
      <ui-carousel-item><img src="/travel.jpg" alt="Travel" /></ui-carousel-item>
    </ui-carousel-content>
  </ui-carousel-viewport>
${arrows ? '  <ui-carousel-next><button type="button" aria-label="Next slide"><!-- chevron-right svg --></button></ui-carousel-next>\n' : ""}  <ui-carousel-indicator-group aria-label="Choose a slide">
    <ui-carousel-indicator page="1"><button type="button" aria-label="Go to slide 1"></button></ui-carousel-indicator>
    <ui-carousel-indicator page="2"><button type="button" aria-label="Go to slide 2"></button></ui-carousel-indicator>
    <ui-carousel-indicator page="3"><button type="button" aria-label="Go to slide 3"></button></ui-carousel-indicator>
  </ui-carousel-indicator-group>
</ui-carousel>`;
  }
  const hidden = fw === "react" ? "<ChevronLeft aria-hidden />" : '<ChevronLeft aria-hidden="true" />';
  const next = hidden.replace("Left", "Right");
  const items = fw === "react"
    ? `{slides.map((slide) => (\n  <CarouselItem key={slide.title}><img src={slide.image} alt={slide.title} /></CarouselItem>\n))}`
    : fw === "vue"
      ? `<CarouselItem v-for="slide in slides" :key="slide.title"><img :src="slide.image" :alt="slide.title" /></CarouselItem>`
      : `{#each slides as slide (slide.title)}\n  <CarouselItem><img src={slide.image} alt={slide.title} /></CarouselItem>\n{/each}`;
  const dots = fw === "react"
    ? `{slides.map((slide, i) => (\n  <CarouselIndicator key={slide.title} page={i + 1} aria-label={\`Go to slide \${i + 1}\`} />\n))}`
    : fw === "vue"
      ? `<CarouselIndicator v-for="(slide, i) in slides" :key="slide.title" :page="i + 1" :aria-label="\`Go to slide \${i + 1}\`" />`
      : `{#each slides as slide, i (slide.title)}\n  <CarouselIndicator page={i + 1} aria-label="Go to slide {i + 1}" />\n{/each}`;
  return `<Carousel${a} aria-label="Featured collections">
${arrows ? `  <CarouselPrevious aria-label="Previous slide">${hidden}</CarouselPrevious>\n` : ""}  <CarouselViewport>
    <CarouselContent>
${pad(items, "      ")}
    </CarouselContent>
  </CarouselViewport>
${arrows ? `  <CarouselNext aria-label="Next slide">${next}</CarouselNext>\n` : ""}  <CarouselIndicatorGroup aria-label="Choose a slide">
${pad(dots, "    ")}
  </CarouselIndicatorGroup>
</Carousel>`;
};

const names = ["Carousel", "CarouselContent", "CarouselIndicator", "CarouselIndicatorGroup", "CarouselItem", "CarouselNext", "CarouselPrevious", "CarouselViewport"];
const script = (extra: Partial<Record<Framework, string>> = {}) => ({
  react: `${icons.react}\n\n${slides}`, vue: `${icons.vue}\n\n${slides}`, svelte: `${icons.svelte}\n\n${slides}`, ...extra,
});

export const carouselSlide = build(names, ["carousel"], carousel({ react: "loop", vue: "loop", svelte: "loop", web: "loop" }), script());
export const carouselFade = build(names, ["carousel"], carousel({ react: 'effect="fade" loop defaultPlaying interval={3000}', vue: 'effect="fade" loop default-playing :interval="3000"', svelte: 'effect="fade" loop defaultPlaying interval={3000}', web: 'data-effect="fade" loop default-playing interval="3000"' }), script());
export const carouselScale = build(names, ["carousel"], carousel({ react: 'effect="scale" loop slidesPerPage={1.3} align="center"', vue: 'effect="scale" loop :slides-per-page="1.3" align="center"', svelte: 'effect="scale" loop slidesPerPage={1.3} align="center"', web: 'data-effect="scale" loop slides-per-page="1.3" align="center" style="--lesx-carousel-per-view: 1.3"' }), script());
export const carouselMulti = build(names, ["carousel"], carousel({ react: "slidesPerPage={2}", vue: ':slides-per-page="2"', svelte: "slidesPerPage={2}", web: 'slides-per-page="2"' }, false), script());
