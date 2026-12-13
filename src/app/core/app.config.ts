import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideTranslateService, TranslateLoader, TranslateParser } from '@ngx-translate/core';
import { PortfolioTranslateParser } from './portfolio-translate-parser';
import { PortfolioTranslateLoader } from './portfolio-translate-loader';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideTranslateService({
      defaultLanguage: 'pt',
      parser: { provide: TranslateParser, useClass: PortfolioTranslateParser },
      loader: { provide: TranslateLoader, useClass: PortfolioTranslateLoader },
    }),
  ],
};
