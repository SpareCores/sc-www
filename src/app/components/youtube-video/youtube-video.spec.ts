import { ComponentFixture, TestBed } from "@angular/core/testing";
import { YoutubeVideo } from "./youtube-video";

describe("YoutubeVideo", () => {
  let fixture: ComponentFixture<YoutubeVideo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [YoutubeVideo],
    }).compileComponents();

    fixture = TestBed.createComponent(YoutubeVideo);
    fixture.componentRef.setInput("videoId", "abc123");
    fixture.componentRef.setInput("title", "A video");
    fixture.componentRef.setInput("thumbnail", "/thumb.webp");
    fixture.detectChanges();
  });

  it("loads the YouTube player only after a click", () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector("iframe")).toBeNull();

    element.querySelector<HTMLButtonElement>("button")?.click();
    fixture.detectChanges();

    expect(element.querySelector("iframe")?.getAttribute("src")).toContain(
      "youtube.com/embed/abc123",
    );
  });
});
