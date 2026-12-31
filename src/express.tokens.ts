import { InjectionToken } from "@angular/core";
import { Request, Response } from "express";

export const REQUEST = new InjectionToken<Request>("REQUEST");
export const RESPONSE = new InjectionToken<Response>("RESPONSE");
export const RENDERED_DOCUMENT_HANDLER = new InjectionToken<
  (document: Document) => void
>("RENDERED_DOCUMENT_HANDLER");
