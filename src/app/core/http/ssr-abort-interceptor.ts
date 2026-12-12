import {
  HttpErrorResponse,
  HttpEvent,
  HttpInterceptorFn,
} from "@angular/common/http";
import { inject } from "@angular/core";
import { Response } from "express";
import { Observable, Subject, throwError } from "rxjs";
import { RESPONSE } from "../../../express.tokens";

const responseClosed = new WeakMap<Response, Subject<void>>();

function closedNotifier(response: Response): Subject<void> {
  let closed = responseClosed.get(response);
  if (!closed) {
    const subject = new Subject<void>();
    response.once("close", () => subject.next());
    responseClosed.set(response, subject);
    closed = subject;
  }
  return closed;
}

function responseClosedError(url: string): HttpErrorResponse {
  return new HttpErrorResponse({
    error: new DOMException("Server response already closed", "AbortError"),
    url,
  });
}

export const ssrAbortInterceptor: HttpInterceptorFn = (req, next) => {
  const response = inject(RESPONSE, { optional: true });

  if (!response) {
    return next(req);
  }

  if (response.writableEnded || response.destroyed) {
    return throwError(() => responseClosedError(req.url));
  }

  const closed = closedNotifier(response);

  return new Observable<HttpEvent<unknown>>((subscriber) => {
    const closedSubscription = closed.subscribe(() =>
      subscriber.error(responseClosedError(req.url)),
    );
    const requestSubscription = next(req).subscribe(subscriber);
    return () => {
      closedSubscription.unsubscribe();
      requestSubscription.unsubscribe();
    };
  });
};
