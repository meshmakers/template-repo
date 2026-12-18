import { InjectionToken } from '@angular/core';

export const LOCAL_STORAGE = new InjectionToken<Storage>('Local Storage', {
  factory: (): Storage => window.localStorage,
});

// red probe: lint error on purpose
export const redProbe: any = 1;
