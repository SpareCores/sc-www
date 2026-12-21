import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AboutSpareCores } from "./about-spare-cores";
import { sharedTestingProviders } from "../../../testing/testbed.providers";

describe("AboutSpareCores", () => {
  let component: AboutSpareCores;
  let fixture: ComponentFixture<AboutSpareCores>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutSpareCores],
      providers: [...sharedTestingProviders],
    }).compileComponents();

    fixture = TestBed.createComponent(AboutSpareCores);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("shows Our Mission with the quotes and the booking button", () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector("h1")?.textContent).toContain("Our Mission");
    expect(
      element.querySelectorAll("#mission-quotes swiper-slide").length,
    ).toBe(4);
    expect(element.querySelector("#meeting-general-demo")).not.toBeNull();
  });
});
