import { Component, afterNextRender, inject, input } from "@angular/core";
import { LucideChevronDown } from "@lucide/angular";
import { Button } from "../button/button";
import { ListingShortcuts } from "../../services/listing-shortcuts";

@Component({
  selector: "sc-listing-shortcuts-toggle",
  imports: [Button, LucideChevronDown],
  templateUrl: "./listing-shortcuts-toggle.html",
  host: {
    class: "relative z-10 flex",
  },
})
export class ListingShortcutsToggle {
  protected readonly shortcuts = inject(ListingShortcuts);

  panelId = input.required<string>();
  captureEvent = input.required<string>();

  constructor() {
    afterNextRender(() => {
      this.shortcuts.restoreOpen();
    });
  }

  toggle(): void {
    this.shortcuts.toggleOpen();
  }
}
