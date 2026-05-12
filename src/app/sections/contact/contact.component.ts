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

        <div class="contact__grid">
          <a class="contact__card card" [href]="'mailto:' + profile.email">
            <p class="contact__label">{{ locale.ui('label_email') }}</p>
            <p class="contact__value">{{ profile.email }}</p>
          </a>
          <a class="contact__card card" [href]="phoneHref">
            <p class="contact__label">{{ locale.ui('label_phone') }}</p>
            <p class="contact__value">{{ profile.phone }}</p>
          </a>
          <a class="contact__card card" [href]="profile.linkedin" target="_blank" rel="noopener">
            <p class="contact__label">{{ locale.ui('label_linkedin') }}</p>
            <p class="contact__value">patrik-karabinos</p>
          </a>
          <a class="contact__card card" [href]="profile.github" target="_blank" rel="noopener">
            <p class="contact__label">{{ locale.ui('label_github') }}</p>
            <p class="contact__value">Patrik1331</p>
          </a>
          <a class="contact__card card" [href]="cvHref()" target="_blank" rel="noopener">
            <p class="contact__label">{{ locale.ui('hero_cta_download') }}</p>
            <p class="contact__value">karabinos-cv-{{ locale.locale() }}.pdf</p>
          </a>
          <div class="contact__card card">
            <p class="contact__label">{{ locale.ui('label_location') }}</p>
            <p class="contact__value">{{ locale.t(profile.location) }}</p>
          </div>
        </div>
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
