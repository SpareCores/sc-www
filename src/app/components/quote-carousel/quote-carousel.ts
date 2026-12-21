import {
  CUSTOM_ELEMENTS_SCHEMA,
  Component,
  input,
  viewChild,
} from "@angular/core";
import {
  ExpandableQuote,
  QuoteItem,
} from "../expandable-quote/expandable-quote";
import { SwiperInit } from "../../directives/swiper-init";

@Component({
  selector: "sc-quote-carousel",
  imports: [ExpandableQuote, SwiperInit],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: "./quote-carousel.html",
  host: { class: "block", ngSkipHydration: "true" },
})
export class QuoteCarousel {
  readonly quotes = input.required<QuoteItem[]>();

  private readonly swiper = viewChild(SwiperInit);

  stopAutoplay(): void {
    this.swiper()?.stopAutoplay();
  }
}
