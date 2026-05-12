import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { profile } from '../../data/profile.data';
import { LocaleService } from '../../services/locale.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contact" class="section section--alt">
      <div class="container">
        <header class="section-head">
          <h2>{{ locale.ui('section_contact') }}</h2>
          <div class="section-head__rule"></div>
          <p class="section-head__lede">{{ locale.ui('contact_lede') }}</p>
        </header>

        <ul class="contact__list">
          <li class="contact__row">
            <a class="contact__link" [href]="'mailto:' + profile.email">
              <svg class="contact__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5v-11Zm2.5-.5a.5.5 0 0 0-.5.5v.4l7 4.2 7-4.2v-.4a.5.5 0 0 0-.5-.5h-13Zm13.5 2.9-6.49 3.9a1 1 0 0 1-1.02 0L5 8.9v8.6a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5V8.9Z"/>
              </svg>
              <span>{{ profile.email }}</span>
            </a>
          </li>
          <li class="contact__row">
            <a class="contact__link" [href]="phoneHref">
              <svg class="contact__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.62 10.79a15.5 15.5 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A18 18 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z"/>
              </svg>
              <span>{{ profile.phone }}</span>
            </a>
          </li>
          <li class="contact__row">
            <a class="contact__link" [href]="profile.linkedin" target="_blank" rel="noopener">
              <svg class="contact__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.22 8h4.56V23H.22V8Zm7.5 0h4.37v2.05h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 7v8.31h-4.56v-7.37c0-1.76-.03-4.02-2.45-4.02-2.45 0-2.83 1.91-2.83 3.89V23H7.72V8Z"/>
              </svg>
              <span>linkedin.com/in/patrik-karabinos</span>
            </a>
          </li>
          <li class="contact__row">
            <a class="contact__link" [href]="profile.github" target="_blank" rel="noopener">
              <svg class="contact__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.87-1.54-3.87-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.51-1.47.11-3.07 0 0 .97-.31 3.18 1.19a11 11 0 0 1 5.78 0c2.2-1.5 3.18-1.19 3.18-1.19.63 1.6.23 2.78.11 3.07.74.81 1.19 1.84 1.19 3.1 0 4.44-2.69 5.41-5.26 5.69.42.36.78 1.08.78 2.18 0 1.58-.01 2.85-.01 3.24 0 .31.21.67.8.55C20.21 21.39 23.5 17.07 23.5 12 23.5 5.65 18.35.5 12 .5Z"/>
              </svg>
              <span>github.com/Patrik1331</span>
            </a>
          </li>
          <li class="contact__row">
            <a class="contact__link" [href]="cvHref()" target="_blank" rel="noopener">
              <svg class="contact__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Zm-1 1.5L18.5 9H14a1 1 0 0 1-1-1V3.5ZM12 18.59l-3.3-3.3 1.42-1.42 1.88 1.89V11h2v4.76l1.88-1.89 1.42 1.42L12 18.59Z"/>
              </svg>
              <span>{{ locale.ui('hero_cta_download') }} (PDF)</span>
            </a>
          </li>
          <li class="contact__row contact__row--static">
            <span class="contact__link contact__link--static">
              <svg class="contact__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2a7 7 0 0 0-7 7c0 4.97 7 13 7 13s7-8.03 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z"/>
              </svg>
              <span>{{ locale.t(profile.location) }}</span>
            </span>
          </li>
        </ul>
      </div>
    </section>
  `,
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  protected readonly locale = inject(LocaleService);
  protected readonly profile = profile;
  protected readonly phoneHref = 'tel:' + profile.phone.replace(/\s/g, '');
  protected readonly cvHref = computed(() => profile.cvFiles[this.locale.locale()]);
}
