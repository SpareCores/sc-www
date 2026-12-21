import { Component, CUSTOM_ELEMENTS_SCHEMA, viewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { SwiperInit } from "./swiper-init";

@Component({
  imports: [SwiperInit],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<swiper-container scSwiperInit init="false"></swiper-container>`,
})
class Host {
  readonly swiper = viewChild.required(SwiperInit);
}

describe("SwiperInit", () => {
  it("creates on a swiper container and stops autoplay safely", () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    expect(() =>
      fixture.componentInstance.swiper().stopAutoplay(),
    ).not.toThrow();
  });
});
