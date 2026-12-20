import { Directive, ElementRef, afterNextRender, inject } from "@angular/core";
import type { SwiperContainer } from "swiper/element";

@Directive({
  selector: "swiper-container[scSwiperInit]",
})
export class SwiperInit {
  private host = inject<ElementRef<SwiperContainer>>(ElementRef);

  constructor() {
    afterNextRender(() => {
      const element = this.host.nativeElement;
      if (typeof element.initialize === "function") {
        element.initialize();
      }
    });
  }

  stopAutoplay(): void {
    this.host.nativeElement.swiper?.autoplay?.stop();
  }
}
