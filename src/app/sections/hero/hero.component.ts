import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { AnchorScrollDirective } from '../../components/anchor-scroll.directive';
import { profile } from '../../data/profile.data';
import { LocaleService } from '../../services/locale.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [AnchorScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="top" class="hero section">
      <div class="container hero__grid">
        <div class="hero__copy">
          <p class="hero__badge">{{ locale.ui('hero_open_to') }}</p>
          <h1 class="hero__name">{{ profile.name }}</h1>
          <p class="hero__role">{{ locale.t(profile.role) }}</p>
          <p class="hero__tagline">{{ locale.t(profile.tagline) }}</p>
          <div class="hero__ctas">
            <a class="btn btn--primary" [href]="cvHref()" target="_blank" rel="noopener">
              {{ locale.ui('hero_cta_download') }}
            </a>
            <a class="btn btn--ghost" href="#contact">{{ locale.ui('hero_cta_contact') }}</a>
          </div>
          <ul class="hero__contacts">
            <li><strong>{{ locale.ui('label_email') }}:</strong> <a [href]="'mailto:' + profile.email">{{ profile.email }}</a></li>
            <li><strong>{{ locale.ui('label_phone') }}:</strong> <a [href]="phoneHref">{{ profile.phone }}</a></li>
            <li><strong>{{ locale.ui('label_location') }}:</strong> {{ locale.t(profile.location) }}</li>
            <li><strong>{{ locale.ui('label_linkedin') }}:</strong> <a [href]="profile.linkedin" target="_blank" rel="noopener">patrik-karabinos</a></li>
          </ul>
        </div>
        <div class="hero__photo">
          <img src="assets/headshot.jpg" alt="Portrait of Patrik Karabinoš" width="320" height="320" fetchpriority="high" />
        </div>
      </div>
    </section>
  `,
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  protected readonly locale = inject(LocaleService);
  protected readonly profile = profile;
  protected readonly cvHref = computed(() => profile.cvFiles[this.locale.locale()]);
  protected readonly phoneHref = 'tel:' + profile.phone.replace(/\s/g, '');
}
