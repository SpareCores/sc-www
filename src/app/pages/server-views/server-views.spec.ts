import { ComponentFixture, TestBed } from "@angular/core/testing";
import { ServerViews } from "./server-views";
import { sharedTestingProviders } from "../../../testing/testbed.providers";

describe("ServerViews", () => {
  let fixture: ComponentFixture<ServerViews>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServerViews],
      providers: [...sharedTestingProviders],
    }).compileComponents();

    fixture = TestBed.createComponent(ServerViews);
    fixture.detectChanges();
  });

  it("links every special listing, grouped by server type and GPU model", () => {
    const element: HTMLElement = fixture.nativeElement;
    const headings = Array.from(element.querySelectorAll("h2")).map((h) =>
      h.textContent?.trim(),
    );

    expect(headings).toEqual(["Server Types", "GPU Models"]);
    expect(
      element.querySelector("#server_view_gpu")?.getAttribute("href"),
    ).toBe("/servers/gpu");
    expect(element.querySelector("#server_view_a100")).not.toBeNull();
  });
});
