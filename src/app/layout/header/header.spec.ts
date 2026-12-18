import { ComponentFixture, TestBed } from "@angular/core/testing";
import { By } from "@angular/platform-browser";
import { CdkDragDrop } from "@angular/cdk/drag-drop";

import { InlineDropdown } from "../../directives/inline-dropdown";
import { Header } from "./header";
import { CompareSelection } from "../../services/compare-selection";
import { sharedTestingProviders } from "../../../testing/testbed.providers";
import { AuthState } from "../../core/auth";
import { NeetoCal } from "../../services/neeto-cal";

describe("Header", () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [...sharedTestingProviders],
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  function openDropdown(triggerSelector: string): HTMLElement {
    fixture.debugElement
      .query(By.css(triggerSelector))
      .injector.get(InlineDropdown)
      .open();
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("lists the menu groups in the same order on desktop and mobile", () => {
    const element = openDropdown("#menu_button");
    const desktopLabels = Array.from(
      element.querySelectorAll(
        "#navigator_button, #mobile-menu-2 sc-button[label='Advisor'], #docs_button, #about_button",
      ),
    ).map((button) => button.getAttribute("id") ?? "advisor");
    const mobileLabels = Array.from(
      element.querySelectorAll("#menu_options .navbar_link"),
    ).map((link) => link.textContent?.trim() ?? "");

    expect(desktopLabels).toEqual([
      "navigator_button",
      "advisor",
      "docs_button",
      "about_button",
    ]);
    const groups = ["Navigator", "Advisor", "Docs", "About"].map((label) =>
      mobileLabels.indexOf(label),
    );
    expect(groups.every((index) => index > -1)).toBeTrue();
    expect([...groups].sort((a, b) => a - b)).toEqual(groups);
    expect(mobileLabels).not.toContain("Resource Tracker");
    expect(mobileLabels).not.toContain("Sentinel");
    expect(mobileLabels).not.toContain("Product Info");
    expect(mobileLabels).not.toContain("Server Prices");
  });

  it("lists the Navigator pages in the planned order", () => {
    const labels = Array.from(
      fixture.nativeElement.querySelectorAll("#navigator_options .navbar_link"),
    ).map((link) => (link as HTMLElement).textContent?.trim());

    expect(labels).toEqual([
      "Vendors",
      "Regions",
      "Servers",
      "GPU",
      "Retiring",
      "Server Comparisons",
      "Databases",
      "Database Comparisons",
      "Storage Prices",
      "Traffic Prices",
    ]);
  });

  it("opens every Docs link on the docs site in a new tab", () => {
    const links = Array.from(
      fixture.nativeElement.querySelectorAll("#docs_options a"),
    ) as HTMLAnchorElement[];

    expect(links.map((link) => link.textContent?.trim())).toEqual([
      "Getting Started",
      "Overview",
      "Data & Licenses",
      "API",
      "Workloads",
      "Benchmark Coverage",
    ]);
    for (const link of links) {
      expect(link.getAttribute("href")).toMatch(
        /^https:\/\/docs\.sparecores\.com\//,
      );
      expect(link.getAttribute("target")).toBe("_blank");
      expect(link.querySelector("svg[lucideExternalLink]")).not.toBeNull();
    }
  });

  it("lists the About pages with Products and Book a Call", () => {
    const labels = Array.from(
      fixture.nativeElement.querySelectorAll("#about_options .navbar_link"),
    ).map((link) => (link as HTMLElement).textContent?.trim());

    expect(labels).toEqual([
      "Our Mission",
      "Products",
      "Partners",
      "Blog",
      "Talks & Slides",
      "Design",
      "Book a Call",
    ]);
  });

  it("shows the account actions in the mobile menu when signed in", () => {
    const auth = TestBed.inject(AuthState);
    spyOn(auth, "isAuthenticated").and.returnValue(true);
    spyOn(auth, "userName").and.returnValue("Jane Doe");
    fixture.detectChanges();

    const menu = openDropdown("#menu_button").querySelector(
      "#menu_options",
    ) as HTMLElement;
    const labels = Array.from(menu.querySelectorAll(".navbar_link")).map(
      (element) => element.textContent?.trim(),
    );

    expect(menu.querySelector("#menu_account")?.textContent).toContain(
      "Jane Doe",
    );
    expect(menu.querySelector('a[routerLink="/bookmarks"]')).not.toBeNull();
    expect(labels).toContain("Edit Profile");
    expect(labels).toContain("Sign Out");
  });

  it("shows Partners in the about navigation", () => {
    openDropdown("#about_button");
    const hostElement = openDropdown("#menu_button");
    const aboutPartnersLink = hostElement.querySelector(
      '#about_options a[routerLink="/about/partners"]',
    );
    const mobilePartnersLink = hostElement.querySelector(
      '#menu_options a[routerLink="/about/partners"]',
    );

    expect(aboutPartnersLink?.textContent).toContain("Partners");
    expect(mobilePartnersLink?.textContent).toContain("Partners");
  });

  it("renders the navigation links while the panels are closed", () => {
    const element: HTMLElement = fixture.nativeElement;
    const navigatorPanel = element.querySelector("#navigator_options");

    expect(navigatorPanel?.closest("[hidden]")).not.toBeNull();
    expect(
      navigatorPanel?.querySelector('a[routerLink="/servers"]'),
    ).not.toBeNull();
    expect(
      element.querySelector('#menu_options a[routerLink="/vendors"]'),
    ).not.toBeNull();
  });

  it("delegates compare reordering to the compare service", () => {
    const serverCompare = TestBed.inject(CompareSelection);
    const reorderSelectedForCompare = spyOn(
      serverCompare,
      "reorderSelectedForCompare",
    );

    component.dropComparedServer({
      previousIndex: 0,
      currentIndex: 2,
    } as CdkDragDrop<unknown>);

    expect(reorderSelectedForCompare).toHaveBeenCalledWith(0, 2);
  });

  it("removes a server from the compare selection", () => {
    const serverCompare = TestBed.inject(CompareSelection);
    const toggleCompare = spyOn(serverCompare, "toggleCompare");
    const server = {
      display_name: "m7a.4xlarge",
      vendor: "aws",
      server: "m7a.4xlarge",
      zonesRegions: [],
    };

    component.removeFromCompare(server);

    expect(toggleCompare).toHaveBeenCalledWith(false, server);
  });

  it("shows the target icon next to the baseline server", () => {
    const serverCompare = TestBed.inject(CompareSelection);
    serverCompare.selectedForCompare = [
      {
        display_name: "m7a.4xlarge",
        vendor: "aws",
        server: "m7a.4xlarge",
        zonesRegions: [],
      },
      {
        display_name: "t2d-standard-16",
        vendor: "gcp",
        server: "t2d-standard-16",
        zonesRegions: [],
      },
    ];
    serverCompare.setBaselineServer({
      vendor: "aws",
      server: "m7a.4xlarge",
    });
    fixture.detectChanges();

    const rows = openDropdown("#compare_button").querySelectorAll(
      "#compare_options .compare_dropdown_row",
    );
    expect(rows.length).toBe(2);
    expect(
      rows[0].querySelector(
        '[aria-label="Toggle baseline server"][aria-pressed="true"]',
      ),
    ).not.toBeNull();
    expect(
      rows[1].querySelector(
        '[aria-label="Toggle baseline server"][aria-pressed="false"]',
      ),
    ).not.toBeNull();
  });

  it("toggles baseline selection from the compare menu", () => {
    const serverCompare = TestBed.inject(CompareSelection);
    const toggleBaselineServer = spyOn(
      serverCompare,
      "toggleBaselineServer",
    ).and.callThrough();
    serverCompare.selectedForCompare = [
      {
        display_name: "m7a.4xlarge",
        vendor: "aws",
        server: "m7a.4xlarge",
        zonesRegions: [],
      },
      {
        display_name: "t2d-standard-16",
        vendor: "gcp",
        server: "t2d-standard-16",
        zonesRegions: [],
      },
    ];
    fixture.detectChanges();

    const baselineButton = openDropdown("#compare_button").querySelector(
      '#compare_options [aria-label="Toggle baseline server"][aria-pressed="false"]',
    ) as HTMLButtonElement;
    baselineButton.click();

    expect(toggleBaselineServer).toHaveBeenCalledWith(
      jasmine.objectContaining({
        vendor: "aws",
        server: "m7a.4xlarge",
      }),
    );
    expect(
      serverCompare.isBaselineServer({ vendor: "aws", server: "m7a.4xlarge" }),
    ).toBeTrue();
  });

  it("shows the Compare button off the compare page", () => {
    const serverCompare = TestBed.inject(CompareSelection);
    serverCompare.selectedForCompare = [
      {
        display_name: "m7a.4xlarge",
        vendor: "aws",
        server: "m7a.4xlarge",
        zonesRegions: [],
      },
      {
        display_name: "t2d-standard-16",
        vendor: "gcp",
        server: "t2d-standard-16",
        zonesRegions: [],
      },
    ];
    spyOn(component, "isOnComparePage").and.returnValue(false);
    fixture.detectChanges();

    const compareButton = openDropdown("#compare_button").querySelector(
      "#compare_options sc-button[label='Compare Servers'] button",
    );

    expect(compareButton?.textContent?.trim()).toBe("Compare Servers");
  });

  it("hides the Compare button on the compare page", () => {
    const serverCompare = TestBed.inject(CompareSelection);
    serverCompare.selectedForCompare = [
      {
        display_name: "m7a.4xlarge",
        vendor: "aws",
        server: "m7a.4xlarge",
        zonesRegions: [],
      },
      {
        display_name: "t2d-standard-16",
        vendor: "gcp",
        server: "t2d-standard-16",
        zonesRegions: [],
      },
    ];
    spyOn(component, "isOnComparePage").and.returnValue(true);
    fixture.detectChanges();

    const compareButton = openDropdown("#compare_button").querySelector(
      "#compare_options sc-button[label='Compare Servers'] button",
    );

    expect(compareButton).toBeNull();
  });

  it("shows Servers and Databases section titles with Compare Databases", () => {
    const serverCompare = TestBed.inject(CompareSelection);
    serverCompare.selectedForCompare = [
      {
        display_name: "m7a.4xlarge",
        vendor: "aws",
        server: "m7a.4xlarge",
        zonesRegions: [],
      },
      {
        display_name: "t2d-standard-16",
        vendor: "gcp",
        server: "t2d-standard-16",
        zonesRegions: [],
      },
    ];
    serverCompare.selectedDatabases = [
      { display_name: "db-a", vendor: "aws", database: "db-a" },
      { display_name: "db-b", vendor: "gcp", database: "db-b" },
    ];
    spyOn(component, "isOnComparePage").and.returnValue(false);
    spyOn(component, "isOnDatabaseComparePage").and.returnValue(false);
    fixture.detectChanges();

    const panel = openDropdown("#compare_button").querySelector(
      "#compare_options",
    ) as HTMLElement;
    const titles = Array.from(
      panel.querySelectorAll(".compare_dropdown_section_title"),
    ).map((el) => el.textContent?.trim());

    expect(titles).toEqual(["Servers", "Databases"]);
    expect(
      panel
        .querySelector("sc-button[label='Compare Databases'] button")
        ?.textContent?.trim(),
    ).toBe("Compare Databases");
  });

  it("shows the panel next to its trigger when opened", () => {
    const panel = openDropdown("#about_button").querySelector(
      "#about_options",
    ) as HTMLElement;

    expect(panel.closest("[hidden]")).toBeNull();
    expect(
      panel.closest(".relative")?.querySelector("#about_button"),
    ).not.toBeNull();
  });

  it("shows a trailing chevron on the labelled menu triggers only", () => {
    const auth = TestBed.inject(AuthState);
    spyOn(auth, "isAuthenticated").and.returnValue(true);
    const serverCompare = TestBed.inject(CompareSelection);
    serverCompare.selectedForCompare = [
      {
        display_name: "m7a.4xlarge",
        vendor: "aws",
        server: "m7a.4xlarge",
        zonesRegions: [],
      },
      {
        display_name: "t2d-standard-16",
        vendor: "gcp",
        server: "t2d-standard-16",
        zonesRegions: [],
      },
    ];
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;

    for (const id of [
      "#about_button",
      "#navigator_button",
      "#docs_button",
      "#auth_button",
    ]) {
      expect(
        element.querySelector(`${id} .sc-button__trailing-icon`),
      ).not.toBeNull();
    }
    expect(element.querySelector("#compare_button")).not.toBeNull();
    expect(
      element.querySelector("#compare_button .sc-button__trailing-icon"),
    ).toBeNull();
  });

  it("opens the header menus on mouse hover", () => {
    const serverCompare = TestBed.inject(CompareSelection);
    serverCompare.selectedForCompare = [
      {
        display_name: "m7a.4xlarge",
        vendor: "aws",
        server: "m7a.4xlarge",
        zonesRegions: [],
      },
      {
        display_name: "t2d-standard-16",
        vendor: "gcp",
        server: "t2d-standard-16",
        zonesRegions: [],
      },
    ];
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;

    for (const [trigger, panel] of [
      ["#navigator_button", "#navigator_options"],
      ["#docs_button", "#docs_options"],
      ["#compare_button", "#compare_options"],
    ]) {
      element
        .querySelector(trigger)
        ?.dispatchEvent(
          new PointerEvent("pointerenter", { pointerType: "mouse" }),
        );
      fixture.detectChanges();

      expect(element.querySelector(panel)?.closest("[hidden]")).toBeNull();
    }
  });

  it("closes the other header menus when one opens on hover", () => {
    openDropdown("#navigator_button");

    fixture.nativeElement
      .querySelector("#about_button")
      .dispatchEvent(
        new PointerEvent("pointerenter", { pointerType: "mouse" }),
      );
    fixture.detectChanges();

    expect(component.aboutDropdown()?.isOpen()).toBeTrue();
    expect(component.navigatorDropdown()?.isOpen()).toBeFalse();
  });

  it("initializes the meeting scheduler as soon as About opens", () => {
    const neetoCal = TestBed.inject(NeetoCal);
    const initialize = spyOn(neetoCal, "initialize");

    openDropdown("#about_button");

    expect(initialize).toHaveBeenCalled();
  });

  it("closes the account and compare menus when the hamburger menu opens", () => {
    const auth = TestBed.inject(AuthState);
    spyOn(auth, "isAuthenticated").and.returnValue(true);
    const serverCompare = TestBed.inject(CompareSelection);
    serverCompare.selectedForCompare = [
      {
        display_name: "m7a.4xlarge",
        vendor: "aws",
        server: "m7a.4xlarge",
        zonesRegions: [],
      },
      {
        display_name: "t2d-standard-16",
        vendor: "gcp",
        server: "t2d-standard-16",
        zonesRegions: [],
      },
    ];
    fixture.detectChanges();

    for (const [trigger, dropdown] of [
      ["#auth_button", component.authDropdown()],
      ["#compare_button", component.compareDropdown()],
    ] as const) {
      openDropdown(trigger);
      expect(dropdown?.isOpen()).toBeTrue();

      openDropdown("#menu_button");

      expect(component.menuDropdown()?.isOpen()).toBeTrue();
      expect(dropdown?.isOpen()).toBeFalse();

      component.closeMenu();
    }
  });

  it("does not open the account menu on hover while the hamburger menu is open", () => {
    const auth = TestBed.inject(AuthState);
    spyOn(auth, "isAuthenticated").and.returnValue(true);
    fixture.detectChanges();
    openDropdown("#menu_button");
    const avatar: HTMLElement =
      fixture.nativeElement.querySelector("#auth_button");

    avatar.dispatchEvent(
      new PointerEvent("pointerenter", { pointerType: "mouse" }),
    );
    fixture.detectChanges();

    expect(component.authDropdown()?.isOpen()).toBeFalse();
    expect(component.menuDropdown()?.isOpen()).toBeTrue();

    avatar.querySelector("button")?.click();
    fixture.detectChanges();

    expect(component.authDropdown()?.isOpen()).toBeTrue();
    expect(component.menuDropdown()?.isOpen()).toBeFalse();
  });

  it("exposes the mobile menu trigger as an expandable button", () => {
    const trigger = fixture.debugElement.query(By.css("#menu_button"))
      .nativeElement as HTMLButtonElement;

    openDropdown("#menu_button");

    expect(trigger.tagName).toBe("BUTTON");
    expect(trigger.getAttribute("aria-haspopup")).toBe("true");
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
  });
});
