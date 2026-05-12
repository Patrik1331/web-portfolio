import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LocaleService } from '../../services/locale.service';
import type { Locale } from '../../models/types';

@Component({
  selector: 'app-lang-switch',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="lang-switch" role="group" aria-label="Language">
      @for (l of locales; track l) {
        <button
          type="button"
          class="lang-switch__btn"
          [class.is-active]="locale.locale() === l"
          [attr.aria-pressed]="locale.locale() === l"
          (click)="setLocale(l)">{{ l.toUpperCase() }}</button>
      }
    </div>
  `,
  styleUrl: './lang-switch.component.scss',
})
export class LangSwitchComponent {
  protected readonly locale = inject(LocaleService);
  private readonly router = inject(Router);
  protected readonly locales: Locale[] = ['en', 'sk'];

  setLocale(locale: Locale): void {
    this.locale.setLocale(locale);
    // Update URL prefix so the choice is shareable / bookmarkable.
    const target = locale === 'sk' ? '/sk' : '/en';
    this.router.navigateByUrl(target);
  }
}
