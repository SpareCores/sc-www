import {
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  computed,
  inject,
  input,
  output,
  signal,
  viewChild,
} from "@angular/core";
import { LucideQuote } from "@lucide/angular";

export type QuoteItem = {
  short: string;
  full?: string[];
  author: string;
  authorUrl?: string;
  role?: string;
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
  private injector = inject(Injector);
  private fullText = viewChild<ElementRef<HTMLElement>>("fullText");

  readonly quote = input.required<QuoteItem>();
  readonly expandedChange = output<boolean>();

  protected readonly expanded = signal(false);
  protected readonly expandable = computed(
    () => (this.quote().full?.length ?? 0) > 0,
  );

  expand(): void {
    this.expanded.set(true);
    this.expandedChange.emit(true);
    afterNextRender(() => this.fullText()?.nativeElement.focus(), {
      injector: this.injector,
    });
  }
}
