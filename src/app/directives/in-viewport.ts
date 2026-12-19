import {
  DestroyRef,
  Directive,
  ElementRef,
  afterNextRender,
  inject,
  input,
  output,
} from "@angular/core";

@Directive({
  selector: "[scInViewport]",
})
export class InViewport {
  readonly scInViewport = output<boolean>();
  readonly scInViewportMargin = input("0px");

  constructor() {
    const element = inject(ElementRef<HTMLElement>).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (typeof IntersectionObserver === "undefined") {
        this.scInViewport.emit(true);
        return;
      }
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            this.scInViewport.emit(entry.isIntersecting);
          }
        },
        { rootMargin: this.scInViewportMargin() },
      );
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
