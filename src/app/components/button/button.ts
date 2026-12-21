import { NgTemplateOutlet } from "@angular/common";
import {
  Component,
  computed,
  effect,
  input,
  output,
  signal,
} from "@angular/core";
import { RouterLink } from "@angular/router";
import { LucideDynamicIcon } from "@lucide/angular";

export type ScButtonSize = "mobile" | "small" | "default" | "large";
export type ScButtonVariant =
  | "solid"
  | "outline"
  | "ghost"
  | "icon"
  | "soft"
  | "white"
  | "link"
  | "dropdown"
  | "benchmark"
  | "close";
export type ScButtonIconPosition = "start" | "end";
export type ScButtonColor =
  | "brand"
  | "neutral"
  | "danger"
  | "inverse"
  | "brand-inverse"
  | "accent";

@Component({
  selector: "sc-button",
  imports: [NgTemplateOutlet, RouterLink, LucideDynamicIcon],
  templateUrl: "./button.html",
  styleUrl: "./button.css",
})
export class Button {
  size = input<ScButtonSize>("default");
  variant = input<ScButtonVariant>("solid");
  color = input<ScButtonColor>("brand");
  label = input<string>("");
  sublabel = input<string | null>(null);
  icon = input<string | null>(null);
  iconPosition = input<ScButtonIconPosition>("end");
  trailingIcon = input<string | null>(null);
  type = input<"button" | "submit" | "reset">("button");
  disabled = input(false);
  href = input<string | null>(null);
  link = input<string | any[] | null>(null);
  queryParams = input<Record<string, any> | null>(null);
  target = input<string | null>(null);
  rel = input<string | null>(null);
  ariaLabel = input<string | null>(null);
  ariaExpanded = input<boolean | null>(null);
  ariaControls = input<string | null>(null);
  ariaPressed = input<boolean | null>(null);
  title = input<string | null>(null);
  buttonClass = input<string>("");
  badge = input<string | number | null>(null);
  badgePing = input(false);
  swatchColor = input<string | null>(null);
  avatarSrc = input<string | null | undefined>(undefined);
  avatarAlt = input<string | null>(null);
  labelClass = input<string>("");
  compact = input(false);
  compactIcon = input<string | null>(null);
  loading = input(false);

  buttonClick = output<MouseEvent>();

  private readonly avatarImageReady = signal(false);

  showSwatch = computed(() => !!this.swatchColor());

  showAvatar = computed(() => this.avatarSrc() !== undefined);

  hasAvatarImage = computed(() => !!this.avatarSrc());

  showAvatarSpinner = computed(
    () => this.hasAvatarImage() && !this.avatarImageReady(),
  );

  avatarAltText = computed(() => this.avatarAlt() || this.label() || "Avatar");

  isCompact = computed(() => this.compact() || !!this.compactIcon());

  resolvedAriaLabel = computed(
    () => this.ariaLabel() || (this.isCompact() ? this.label() : null),
  );

  isDisabled = computed(() => this.disabled() || this.loading());

  showStartIcon = computed(
    () =>
      !!this.icon() &&
      !this.loading() &&
      !this.label() &&
      !this.showAvatar() &&
      this.variant() !== "dropdown" &&
      this.variant() !== "benchmark",
  );

  isMultilineLabel = computed(() => this.label().includes("\n"));

  hasBadge = computed(
    () =>
      this.badge() !== null &&
      this.badge() !== undefined &&
      this.badge() !== "",
  );

  constructor() {
    effect(() => {
      this.avatarImageReady.set(!this.avatarSrc());
    });
  }

  markAvatarReady(): void {
    this.avatarImageReady.set(true);
  }

  isIconOnly = computed(
    () =>
      !!this.icon() &&
      !this.label() &&
      !this.showAvatar() &&
      this.variant() !== "dropdown" &&
      this.variant() !== "benchmark",
  );

  buttonClasses = computed(() => {
    const classes = [
      "sc-button",
      `sc-button--${this.size()}`,
      `sc-button--${this.variant()}`,
      `sc-button--${this.color()}`,
    ];

    if (this.variant() === "solid") {
      classes.push("btn-primary");
    } else if (this.variant() === "outline") {
      classes.push("btn-primary-outline");
    } else if (this.variant() === "dropdown") {
      classes.push("dropdown_button", "chart-selector-button");
      if (this.size() === "large") {
        classes.push("chart-selector-button--comfortable");
      }
    } else if (this.variant() === "benchmark") {
      classes.push("dropdown_button");
    }

    if (this.buttonClass()) {
      classes.push(this.buttonClass());
    }

    if (this.isIconOnly()) {
      classes.push("sc-button--icon-only");
    }

    return classes.join(" ");
  });

  onClick(event: MouseEvent) {
    if (this.isDisabled()) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    this.buttonClick.emit(event);
  }
}
