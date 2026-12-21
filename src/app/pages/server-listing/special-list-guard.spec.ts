import { Route, UrlSegment } from "@angular/router";
import { specialListGuard } from "./special-list-guard";

describe("specialListGuard", () => {
  function run(id: string) {
    const segments = [new UrlSegment("servers", {}), new UrlSegment(id, {})];
    return specialListGuard({} as Route, segments);
  }

  it("matches featured server lists", () => {
    expect(run("dedicated")).toBeTrue();
  });

  it("does not match unknown lists", () => {
    expect(run("no-such-list")).toBeFalse();
  });
});
