import { Component, input, output } from "@angular/core";
import { Button } from "../button/button";

@Component({
  selector: "sc-listing-floating-actions",
  imports: [Button],
  templateUrl: "./listing-floating-actions.html",
})
export class ListingFloatingActions {
  filterCount = input(0);
  sidebarCollapsed = input(false);
  label = input("Filters");
  icon = input("funnel");
  ariaLabel = input("Open filters");
  clearIcon = input("funnel-x");
  clearLabel = input("Clear");
  clearAriaLabel = input("Clear filters");

  openFilters = output<void>();
  clearFilters = output<void>();
}
