import { CUSTOM_ELEMENTS_SCHEMA, Component, input } from "@angular/core";
import { RouterLink, UrlTree } from "@angular/router";
import { LucideLightbulb } from "@lucide/angular";
import { SwiperInit } from "../../directives/swiper-init";

export type FactPart = { text: string; link?: UrlTree };
export type FactItem = { text: string; parts: FactPart[] };

@Component({
  selector: "sc-fact-carousel",
  imports: [RouterLink, LucideLightbulb, SwiperInit],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: "./fact-carousel.html",
  host: { class: "block", ngSkipHydration: "true" },
})
export class FactCarousel {
  readonly facts = input.required<FactItem[]>();
}
