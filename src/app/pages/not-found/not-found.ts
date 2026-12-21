import { Component } from "@angular/core";
import { NotFoundMessage } from "../../components/not-found-message/not-found-message";

@Component({
  selector: "sc-not-found",
  imports: [NotFoundMessage],
  templateUrl: "./not-found.html",
  host: { class: "flex flex-1 flex-col" },
})
export class NotFound {}
