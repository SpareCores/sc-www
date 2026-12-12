import { Component, signal, viewChild } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { InlineDropdown } from "./inline-dropdown";

@Component({
  template: `
    <button
      id="trigger"
      [scInlineDropdown]="panel"
      #dropdown="scInlineDropdown"
      [openOnHover]="hover()"
    >
      Open dropdown
    </button>
    <div #panel id="panel" [hidden]="!dropdown.isOpen()">
      <a id="first" href="/first">First</a>
    </div>
    <button id="outside">Outside</button>
  `,
  imports: [InlineDropdown],
})
class HostComponent {
  dropdown = viewChild.required<InlineDropdown>("dropdown");
  hover = signal(true);
}

describe("InlineDropdown", () => {
  let fixture: ComponentFixture<HostComponent>;
  let trigger: HTMLButtonElement;
  let panel: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HostComponent);
    fixture.autoDetectChanges();
    await fixture.whenStable();
    trigger = fixture.nativeElement.querySelector("#trigger");
    panel = fixture.nativeElement.querySelector("#panel");
  });

  function mouseClick(element: HTMLElement) {
    element.dispatchEvent(
      new MouseEvent("click", { bubbles: true, detail: 1 }),
    );
  }

  it("renders the panel hidden until the trigger is clicked", async () => {
    expect(panel.hidden).toBeTrue();

    mouseClick(trigger);
    await fixture.whenStable();

    expect(panel.hidden).toBeFalse();
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(trigger.getAttribute("aria-haspopup")).toBe("true");
  });

  it("closes on an outside click", async () => {
    mouseClick(trigger);
    mouseClick(fixture.nativeElement.querySelector("#outside"));
    await fixture.whenStable();

    expect(panel.hidden).toBeTrue();
  });

  it("closes on Escape and focuses the trigger", async () => {
    mouseClick(trigger);
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
    await fixture.whenStable();

    expect(panel.hidden).toBeTrue();
    expect(document.activeElement).toBe(trigger);
  });

  it("focuses the first item when opened from the keyboard", async () => {
    trigger.click();
    await fixture.whenStable();

    expect(document.activeElement?.id).toBe("first");
  });

  it("closes when focus leaves the trigger and panel", async () => {
    mouseClick(trigger);
    fixture.nativeElement.querySelector("#outside").focus();
    await fixture.whenStable();

    expect(fixture.componentInstance.dropdown().isOpen()).toBeFalse();
  });

  describe("hover", () => {
    function pointer(
      element: HTMLElement,
      type: "pointerenter" | "pointerleave",
      init: PointerEventInit = {},
    ) {
      element.dispatchEvent(
        new PointerEvent(type, { pointerType: "mouse", ...init }),
      );
    }

    function isOpen(): boolean {
      return fixture.componentInstance.dropdown().isOpen();
    }

    it("opens on mouse hover", () => {
      pointer(trigger, "pointerenter");

      expect(isOpen()).toBeTrue();
    });

    it("ignores touch pointers", () => {
      pointer(trigger, "pointerenter", { pointerType: "touch" });

      expect(isOpen()).toBeFalse();
    });

    it("ignores hover when openOnHover is off", async () => {
      fixture.componentInstance.hover.set(false);
      await fixture.whenStable();

      pointer(trigger, "pointerenter");

      expect(isOpen()).toBeFalse();
    });

    it("closes as soon as the pointer leaves the trigger and panel", () => {
      const outside = fixture.nativeElement.querySelector("#outside");
      pointer(trigger, "pointerenter");
      pointer(trigger, "pointerleave", { relatedTarget: outside });

      expect(isOpen()).toBeFalse();
    });

    it("stays open when the pointer moves between the trigger and the panel", () => {
      pointer(trigger, "pointerenter");
      pointer(trigger, "pointerleave", {
        relatedTarget: panel.querySelector("#first"),
      });
      pointer(panel, "pointerenter");
      pointer(panel, "pointerleave", { relatedTarget: trigger });

      expect(isOpen()).toBeTrue();
    });

    it("stays open when the pointer leaves with a button pressed", () => {
      pointer(trigger, "pointerenter");
      pointer(panel, "pointerleave", { buttons: 1 });

      expect(isOpen()).toBeTrue();
    });

    it("ignores hover while a button is pressed", () => {
      pointer(trigger, "pointerenter", { buttons: 1 });

      expect(isOpen()).toBeFalse();
    });

    it("stays open on leave while keyboard focus is in the panel", async () => {
      trigger.click();
      await fixture.whenStable();
      pointer(trigger, "pointerenter");
      pointer(trigger, "pointerleave", {
        relatedTarget: fixture.nativeElement.querySelector("#outside"),
      });

      expect(document.activeElement?.id).toBe("first");
      expect(isOpen()).toBeTrue();
    });

    it("moves focus into a hover-opened panel on keyboard activation", () => {
      pointer(trigger, "pointerenter");
      trigger.click();

      expect(isOpen()).toBeTrue();
      expect(document.activeElement?.id).toBe("first");
    });

    it("keeps a hover-opened menu open on click, then toggles", () => {
      pointer(trigger, "pointerenter");
      mouseClick(trigger);

      expect(isOpen()).toBeTrue();

      mouseClick(trigger);

      expect(isOpen()).toBeFalse();
    });
  });
});
