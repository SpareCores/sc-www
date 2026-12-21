import { inject, Injectable } from "@angular/core";
import { RESPONSE } from "../../express.tokens";

@Injectable({
  providedIn: "root",
})
export class ResponseStatus {
  private response = inject(RESPONSE, { optional: true });

  setNotFound(): void {
    if (this.response && !this.response.headersSent) {
      this.response.status(404);
    }
  }
}
