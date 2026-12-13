import { Injectable } from '@angular/core';
import { TranslateLoader, TranslationObject } from '@ngx-translate/core';
import { from, Observable, of } from 'rxjs';
import pt from '../../i18n/pt.json';

// Os JSONs têm dados além de texto (ex.: `visible: boolean` nas experiências),
// que o tipo TranslationObject não aceita; o PortfolioTranslateParser trata isso.
const asTranslation = (json: unknown) => json as TranslationObject;

/**
 * Português (idioma padrão) vai junto no bundle: a página abre sem buscar JSON na rede.
 * Os outros idiomas viram chunks separados, carregados só quando o usuário troca de idioma.
 */
@Injectable()
export class PortfolioTranslateLoader implements TranslateLoader {
  getTranslation(lang: string): Observable<TranslationObject> {
    switch (lang) {
      case 'en':
        return from(import('../../i18n/en.json').then((m) => asTranslation(m.default)));
      case 'es':
        return from(import('../../i18n/es.json').then((m) => asTranslation(m.default)));
      default:
        return of(asTranslation(pt));
    }
  }
}
