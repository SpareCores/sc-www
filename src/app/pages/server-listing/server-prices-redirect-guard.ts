import { inject } from "@angular/core";
import { CanActivateFn, RedirectCommand, Router } from "@angular/router";
import { SERVER_PRICES_RETIRED_TOAST_ID } from "../../services/toast-ids";
import { Toast } from "../../services/toast";
import {
  SERVER_PRICES_RETIRED_TOAST_BODY,
  SERVER_PRICES_RETIRED_TOAST_TITLE,
} from "../../services/url-toast-content";

export const serverPricesRedirectGuard: CanActivateFn = (route) => {
  if (route.queryParamMap.get("from") !== "server_prices") {
    return true;
  }

  inject(Toast).show({
    title: SERVER_PRICES_RETIRED_TOAST_TITLE,
    body: SERVER_PRICES_RETIRED_TOAST_BODY,
    id: SERVER_PRICES_RETIRED_TOAST_ID,
    duration: 10000,
  });

  const urlTree = inject(Router).createUrlTree(["/servers"], {
    queryParams: { ...route.queryParams, from: null },
  });
  return new RedirectCommand(urlTree, { replaceUrl: true });
};
