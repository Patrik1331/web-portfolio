import { computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import type { I18nList, I18nString, Locale } from '../models/types';
import { ui } from '../data/i18n.data';

const STORAGE_KEY = 'pk_locale';

@Injectable({ providedIn: 'root' })
export class LocaleService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly _locale = signal<Locale>('en');
  readonly locale = this._locale.asReadonly();
  readonly isSk = computed(() => this._locale() === 'sk');

  setLocale(locale: Locale): void {
    this._locale.set(locale);
    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.setItem(STORAGE_KEY, locale);
      } catch {
        // ignore — private mode or quota
      }
      document.documentElement.setAttribute('lang', locale);
    }
  }

  initFromStorage(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as Locale | null;
      if (stored === 'en' || stored === 'sk') {
        this._locale.set(stored);
        document.documentElement.setAttribute('lang', stored);
      }
    } catch {
      // ignore
    }
  }

  t(token: I18nString): string {
    return token[this._locale()];
  }

  tList(token: I18nList): readonly string[] {
    return token[this._locale()];
  }

  ui(key: keyof typeof ui): string {
    return ui[key][this._locale()];
  }
}
