import { Directive, ElementRef, afterNextRender, inject } from "@angular/core";
import type { SwiperContainer } from "swiper/element";

@Directive({
  selector: "swiper-container[scSwiperInit]",
  host: {
    "(focusin)": "pauseAutoplay()",
    "(focusout)": "resumeAutoplay()",
  },
})
export class SwiperInit {
  private host = inject<ElementRef<SwiperContainer>>(ElementRef);

  constructor() {
    afterNextRender(() => {
      const element = this.host.nativeElement;
      if (typeof element.initialize !== "function") {
        return;
      }
      element.initialize();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        this.stopAutoplay();
      }
    });
  }

  stopAutoplay(): void {
    this.host.nativeElement.swiper?.autoplay?.stop();
  }

  protected pauseAutoplay(): void {
    this.host.nativeElement.swiper?.autoplay?.pause();
  }

  protected resumeAutoplay(): void {
    const autoplay = this.host.nativeElement.swiper?.autoplay;
    if (autoplay?.running) {
      autoplay.resume();
    }
  }
}
