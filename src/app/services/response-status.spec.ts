import { TestBed } from "@angular/core/testing";
import { Response } from "express";
import { RESPONSE } from "../../express.tokens";
import { ResponseStatus } from "./response-status";

describe("ResponseStatus", () => {
  it("sets 404 on the server response", () => {
    const status = jasmine.createSpy("status");
    TestBed.configureTestingModule({
      providers: [
        {
          provide: RESPONSE,
          useValue: { headersSent: false, status } as unknown as Response,
        },
      ],
    });

    TestBed.inject(ResponseStatus).setNotFound();

    expect(status).toHaveBeenCalledOnceWith(404);
  });

  it("does nothing in the browser", () => {
    expect(() => TestBed.inject(ResponseStatus).setNotFound()).not.toThrow();
  });
});
