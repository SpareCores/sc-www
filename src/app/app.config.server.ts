import {
  mergeApplicationConfig,
  ApplicationConfig,
  DOCUMENT,
  inject,
} from "@angular/core";
import {
  BEFORE_APP_SERIALIZED,
  provideServerRendering,
} from "@angular/platform-server";
import { appConfig } from "./app.config";
import { RENDERED_DOCUMENT_HANDLER } from "../express.tokens";

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(),
    {
      provide: BEFORE_APP_SERIALIZED,
      multi: true,
      useFactory: () => {
        const document = inject(DOCUMENT);
        const handler = inject(RENDERED_DOCUMENT_HANDLER, { optional: true });
        return () => handler?.(document);
      },
    },
  ],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
