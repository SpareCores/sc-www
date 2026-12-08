import { Component } from "@angular/core";
import { ThemeText } from "../../components/theme-text/theme-text";
import {
  LucideBookText,
  LucideDynamicIcon,
  LucideMail,
  LucideNewspaper,
} from "@lucide/angular";
import { RouterLink } from "@angular/router";

@Component({
  selector: "sc-footer",
  imports: [
    ThemeText,
    LucideBookText,
    LucideDynamicIcon,
    LucideMail,
    LucideNewspaper,
    RouterLink,
  ],
  templateUrl: "./footer.html",
  styleUrl: "./footer.css",
})
export class Footer {
  currentYear = new Date().getFullYear();
}
