import { Component, computed, inject, input, signal } from "@angular/core";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";
import { LucidePlay } from "@lucide/angular";

@Component({
  selector: "sc-youtube-video",
  imports: [LucidePlay],
  templateUrl: "./youtube-video.html",
})
export class YoutubeVideo {
  private sanitizer = inject(DomSanitizer);

  videoId = input.required<string>();
  title = input.required<string>();
  thumbnail = input.required<string>();

  protected readonly playing = signal(false);

  protected readonly embedUrl = computed<SafeResourceUrl>(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${encodeURIComponent(this.videoId())}?autoplay=1`,
    ),
  );

  play(): void {
    this.playing.set(true);
  }
}
