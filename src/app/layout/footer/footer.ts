import { Component } from "@angular/core";
import { ThemeText } from "../../components/theme-text/theme-text";
import {
  LucideBookText,
  LucideDynamicIcon,
  LucideMail,
  LucideScrollText,
} from "@lucide/angular";
import { RouterLink } from "@angular/router";

@Component({
  selector: "sc-footer",
  imports: [
    ThemeText,
    LucideBookText,
    LucideDynamicIcon,
    LucideMail,
    LucideScrollText,
    RouterLink,
  ],
  templateUrl: "./footer.html",
  styleUrl: "./footer.css",
})
export class Footer {
  currentYear = new Date().getFullYear();
}
