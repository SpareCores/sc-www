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
  let callback: IntersectionObserverCallback | undefined;
  const observe = jasmine.createSpy("observe");
  const disconnect = jasmine.createSpy("disconnect");

  function report(isIntersecting: boolean): void {
    callback?.(
      [{ isIntersecting } as IntersectionObserverEntry],
      {} as IntersectionObserver,
    );
  }

  const realObserver = window.IntersectionObserver;

  class FakeIntersectionObserver {
    readonly observe = observe;
    readonly disconnect = disconnect;

    constructor(observerCallback: IntersectionObserverCallback) {
      callback = observerCallback;
    }
  }

  beforeEach(() => {
    callback = undefined;
    observe.calls.reset();
    disconnect.calls.reset();
    window.IntersectionObserver =
      FakeIntersectionObserver as unknown as typeof IntersectionObserver;
  });

  afterEach(() => {
    window.IntersectionObserver = realObserver;
  });

  it("reports whether the element is in the viewport", async () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(observe).toHaveBeenCalledTimes(1);

    report(true);
    expect(fixture.componentInstance.visible()).toBeTrue();

    report(false);
    expect(fixture.componentInstance.visible()).toBeFalse();

    fixture.destroy();
    expect(disconnect).toHaveBeenCalledTimes(1);
  });
});
