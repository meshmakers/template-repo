import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { provideTranslateTesting } from '../../testing/translate-providers';
import { LanguageSettingsDto } from '../models/language-settings.model';
import { LanguageService } from './language.service';

const SETTINGS: LanguageSettingsDto = {
  defaultLanguage: { cultureCode: 'en-GB', name: 'English', flagIcon: 'gb' },
  supportedLanguages: [
    { cultureCode: 'en-GB', name: 'English', flagIcon: 'gb' },
    { cultureCode: 'de-AT', name: 'Deutsch (AT)', flagIcon: 'at' },
  ],
};

describe('LanguageService', () => {
  function setup() {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideTranslateTesting()],
    });
    return {
      service: TestBed.inject(LanguageService),
      translate: TestBed.inject(TranslateService),
    };
  }

  it('uses the default language as fallback and current language of ngx-translate', () => {
    const { service, translate } = setup();
    service.initialize(SETTINGS);
    expect(translate.getFallbackLang()).toBe('en-GB');
    expect(translate.getCurrentLang()).toBe('en-GB');
    expect(service.currentLanguage()?.cultureCode).toBe('en-GB');
  });

  it('switches to a supported language and keeps the default as fallback', () => {
    const { service, translate } = setup();
    service.initialize(SETTINGS);
    service.setActiveLanguage('de-AT');
    expect(translate.getCurrentLang()).toBe('de-AT');
    expect(translate.getFallbackLang()).toBe('en-GB');
    expect(service.currentLanguage()?.cultureCode).toBe('de-AT');
  });

  it('ignores an unsupported language', () => {
    const { service, translate } = setup();
    service.initialize(SETTINGS);
    service.setActiveLanguage('fr-FR');
    expect(translate.getCurrentLang()).toBe('en-GB');
    expect(service.currentLanguage()?.cultureCode).toBe('en-GB');
  });
});
