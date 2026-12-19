import { Component, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { InViewport } from "./in-viewport";

@Component({
  imports: [InViewport],
  template: `<div (scInViewport)="visible.set($event)">content</div>`,
})
class HostComponent {
  readonly visible = signal<boolean | null>(null);
}

describe("InViewport", () => {
  it("reports whether the element is in the viewport", async () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(fixture.componentInstance.visible()).toBeTrue();
  });
});
