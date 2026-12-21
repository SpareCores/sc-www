import { ComponentFixture, TestBed } from "@angular/core/testing";

import { TOS } from "./tos";
import { sharedTestingProviders } from "../../../testing/testbed.providers";
import { ActivatedRoute, convertToParamMap } from "@angular/router";
import { of } from "rxjs";
import { ResponseStatus } from "../../services/response-status";

describe("TOS", () => {
  let component: TOS;
  let fixture: ComponentFixture<TOS>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TOS],
      providers: [...sharedTestingProviders],
    }).compileComponents();

    fixture = TestBed.createComponent(TOS);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});

describe("TOS with an unknown legal page", () => {
  it("shows the not found message with a 404 status", async () => {
    await TestBed.configureTestingModule({
      imports: [TOS],
      providers: [
        ...sharedTestingProviders,
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: "no such page" })) },
        },
      ],
    }).compileComponents();
    const setNotFound = spyOn(TestBed.inject(ResponseStatus), "setNotFound");

    const fixture = TestBed.createComponent(TOS);
    fixture.detectChanges();

    fixture.detectChanges();

    expect(fixture.componentInstance.articleNotFound).toBeTrue();
    expect(
      fixture.nativeElement.querySelector("sc-not-found-message")?.textContent,
    ).toContain("Legal Document Not Found");
    expect(setNotFound).toHaveBeenCalledTimes(1);
  });
});
