import { Component, Input } from "@angular/core";
import { Button } from "../button/button";

@Component({
  selector: "sc-pagination",
  imports: [Button],
  templateUrl: "./pagination.html",
  styleUrl: "./pagination.css",
})
export class Pagination {
  @Input() baseQueryParams: any;
  @Input() currentPage!: number;
  @Input() totalPages!: number;
  @Input() baseURL!: string;

  getQueryObjectForPage(pageTarget: number) {
    const page = Math.max(pageTarget, 1);
    const paramObject = JSON.parse(JSON.stringify(this.baseQueryParams));

    paramObject.page = page;

    return paramObject;
  }

  possiblePages() {
    const min = Math.max(this.currentPage - 1, 2);
    const max = Math.min(this.currentPage + 1, this.totalPages - 1);
    return Array.from(
      { length: Math.max(max - min + 1, 0) },
      (_, i) => i + min,
    );
  }
}
