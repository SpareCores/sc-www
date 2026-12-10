import {
  DestroyRef,
  Directive,
  ElementRef,
  Injector,
  Renderer2,
  afterNextRender,
  booleanAttribute,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
} from "@angular/core";
import { DOCUMENT } from "@angular/common";
import {
  focusFirst,
  focusTarget,
  isKeyboardActivation,
} from "./dropdown-focus";

@Directive({
  selector: "[scInlineDropdown]",
  exportAs: "scInlineDropdown",
  host: {
    "(click)": "onHostClick($event)",
    "(pointerenter)": "onPointerEnter($event)",
    "(pointerleave)": "onPointerLeave($event)",
    "(document:click)": "onDocumentClick($event)",
    "(document:focusin)": "onDocumentFocusIn($event)",
    "(document:keydown.escape)": "onEscape()",
  },
})
export class InlineDropdown {
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private renderer = inject(Renderer2);
  private injector = inject(Injector);
  private destroyRef = inject(DestroyRef);
  private document = inject(DOCUMENT);

  scInlineDropdown = input.required<HTMLElement>();
  dropdownEnabled = input(true);
  openOnHover = input(false, { transform: booleanAttribute });

  dropdownOpened = output<void>();

  readonly isOpen = signal(false);

  private openedByHover = false;

  constructor() {
    effect(() => {
      if (!this.dropdownEnabled()) {
        untracked(() => this.hide());
      }
    });

    afterNextRender(() => {
      this.syncAria();
      this.listenToPanelHover();
    });
  }

  open(focusPanel = false) {
    if (this.isOpen() || !this.dropdownEnabled()) {
      return;
    }

    this.isOpen.set(true);
    this.syncAria();
    this.dropdownOpened.emit();

    if (focusPanel) {
      afterNextRender(() => focusFirst(this.scInlineDropdown()), {
        injector: this.injector,
      });
    }
  }

  hide() {
    this.openedByHover = false;

    if (!this.isOpen()) {
      return;
    }

    this.isOpen.set(false);
    this.syncAria();
  }

  toggle(focusPanel = false) {
    if (this.isOpen()) {
      this.hide();
    } else {
      this.open(focusPanel);
    }
  }

  protected onHostClick(event: MouseEvent) {
    if (!this.dropdownEnabled()) {
      return;
    }

    if (this.openedByHover && this.isOpen()) {
      this.openedByHover = false;
      if (isKeyboardActivation(event)) {
        focusFirst(this.scInlineDropdown());
      }
      return;
    }

    this.toggle(isKeyboardActivation(event));
  }

  protected onPointerEnter(event: PointerEvent) {
    if (!this.isHoverPointer(event) || event.buttons !== 0) {
      return;
    }

    if (!this.isOpen()) {
      this.open();
      this.openedByHover = this.isOpen();
    }
  }

  protected onPointerLeave(event: PointerEvent) {
    if (
      !this.isHoverPointer(event) ||
      !this.isOpen() ||
      event.buttons !== 0 ||
      this.containsTarget(event.relatedTarget) ||
      this.hasKeyboardFocusInPanel()
    ) {
      return;
    }

    this.hide();
  }

  protected onDocumentClick(event: MouseEvent) {
    if (this.isOpen() && !this.containsTarget(event.target)) {
      this.hide();
    }
  }

  protected onDocumentFocusIn(event: FocusEvent) {
    if (this.isOpen() && !this.containsTarget(event.target)) {
      this.hide();
    }
  }

  protected onEscape() {
    if (!this.isOpen()) {
      return;
    }

    this.hide();
    focusTarget(this.host.nativeElement).focus();
  }

  private isHoverPointer(event: PointerEvent): boolean {
    return (
      this.openOnHover() &&
      this.dropdownEnabled() &&
      event.pointerType === "mouse"
    );
  }

  private hasKeyboardFocusInPanel(): boolean {
    const active = this.document.activeElement;
    return (
      !!active &&
      this.scInlineDropdown().contains(active) &&
      active.matches(":focus-visible")
    );
  }

  private listenToPanelHover() {
    const panel = this.scInlineDropdown();
    const stopEnter = this.renderer.listen(
      panel,
      "pointerenter",
      (event: PointerEvent) => this.onPointerEnter(event),
    );
    const stopLeave = this.renderer.listen(
      panel,
      "pointerleave",
      (event: PointerEvent) => this.onPointerLeave(event),
    );
    this.destroyRef.onDestroy(() => {
      stopEnter();
      stopLeave();
    });
  }

  private containsTarget(target: EventTarget | null): boolean {
    const node = target as Node | null;
    return (
      this.host.nativeElement.contains(node) ||
      this.scInlineDropdown().contains(node)
    );
  }

  private syncAria() {
    const target = focusTarget(this.host.nativeElement);
    this.renderer.setAttribute(target, "aria-haspopup", "true");
    this.renderer.setAttribute(target, "aria-expanded", String(this.isOpen()));
  }
}
