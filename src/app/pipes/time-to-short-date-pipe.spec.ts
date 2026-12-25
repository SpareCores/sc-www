import { TimeToShortDatePipe } from "./time-to-short-date-pipe";

describe("TimeToShortDatePipe", () => {
  it("create an instance", () => {
    const pipe = new TimeToShortDatePipe();
    expect(pipe).toBeTruthy();
  });

  it("shows the UTC date in every time zone", () => {
    const format = spyOn(
      Date.prototype,
      "toLocaleDateString",
    ).and.callThrough();
    const pipe = new TimeToShortDatePipe();

    expect(pipe.transform(new Date("2026-12-12T00:00:00Z"))).toBe(
      "Dec 12, 2026",
    );
    expect(pipe.transform(new Date("2026-12-12T23:59:00Z"))).toBe(
      "Dec 12, 2026",
    );
    expect(format).toHaveBeenCalledWith(
      "en-US",
      jasmine.objectContaining({ timeZone: "UTC" }),
    );
  });
});
