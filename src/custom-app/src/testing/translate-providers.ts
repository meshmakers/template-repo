import { Provider } from '@angular/core';
import {
  TranslateLoader,
  provideTranslateLoader,
  provideTranslateService,
} from '@ngx-translate/core';
import { Observable, of } from 'rxjs';

class FakeLoader implements TranslateLoader {
  getTranslation(): Observable<Record<string, string>> {
    return of({ GREETING: 'Hello World' });
  }
}

/** Translation providers for unit tests: a fixed loader instead of the JSON files (ngx-translate 18 API). */
export function provideTranslateTesting(): Provider[] {
  return provideTranslateService({
    loader: provideTranslateLoader(FakeLoader),
  });
}
