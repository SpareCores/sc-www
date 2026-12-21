import { ComponentFixture, TestBed } from "@angular/core/testing";
import { ExpandableQuote } from "./expandable-quote";

describe("ExpandableQuote", () => {
  let fixture: ComponentFixture<ExpandableQuote>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpandableQuote],
    }).compileComponents();

    fixture = TestBed.createComponent(ExpandableQuote);
    fixture.componentRef.setInput("quote", {
      short: "Short text [...]",
      full: ["First paragraph.", "Second paragraph."],
      author: "Ada Lovelace",
      role: "Engineer",
      organization: "Example",
      organizationUrl: "https://example.com",
    });
    fixture.detectChanges();
  });

  it("shows the short version until clicked, then the full text", async () => {
    const element: HTMLElement = fixture.nativeElement;
    const expanded = spyOn(fixture.componentInstance.expandedChange, "emit");

    expect(element.textContent).toContain("Short text [...]");
    expect(element.textContent?.replace(/\s+/g, " ")).toContain(
      "Ada Lovelace, Engineer, Example",
    );

    element.querySelector("button")?.click();
    fixture.detectChanges();

    expect(element.textContent).toContain("Second paragraph.");
    expect(element.querySelector("a")?.getAttribute("href")).toBe(
      "https://example.com",
    );
    expect(expanded).toHaveBeenCalledWith(true);
    await fixture.whenStable();
    expect(document.activeElement?.textContent).toContain("Second paragraph.");
  });

  it("shows a quote without a full text as plain text, linking the author", () => {
    fixture.componentRef.setInput("quote", {
      short: "Plain quote.",
      author: "Grace Hopper",
      authorUrl: "https://example.com/grace",
    });
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector("button")).toBeNull();
    expect(element.textContent?.replace(/\s+/g, " ")).toContain(
      "— Grace Hopper",
    );
    expect(element.querySelector("a")?.getAttribute("href")).toBe(
      "https://example.com/grace",
    );
  });
});
