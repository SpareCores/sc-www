import { Component, computed, input, output, signal } from "@angular/core";
import { LucideQuote } from "@lucide/angular";

export type QuoteItem = {
  short: string;
  full: string[];
  author: string;
  role: string;
  organization?: string;
  organizationUrl?: string;
  label?: string;
};

@Component({
  selector: "sc-expandable-quote",
  imports: [LucideQuote],
  templateUrl: "./expandable-quote.html",
  host: { class: "block" },
})
export class ExpandableQuote {
  readonly quote = input.required<QuoteItem>();
  readonly expandedChange = output<boolean>();

  protected readonly expanded = signal(false);
  protected readonly attributionPrefix = computed(() => {
    const { author, role, organization } = this.quote();
    return `— ${author}, ${role}${organization ? ", " : ""}`;
  });

  expand(): void {
    this.expanded.set(true);
    this.expandedChange.emit(true);
  }
}
