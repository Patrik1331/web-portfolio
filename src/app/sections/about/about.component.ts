import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AnchorScrollDirective } from '../../components/anchor-scroll.directive';
import { aboutParagraphs, sabbatical } from '../../data/about.data';
import { LocaleService } from '../../services/locale.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [AnchorScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="about" class="section section--alt">
      <div class="container">
        <header class="section-head">
          <h2>{{ locale.ui('section_about') }}</h2>
          <div class="section-head__rule"></div>
        </header>
        <div class="about__grid">
          <div class="about__copy">
            @for (p of paragraphs; track p) {
              <p>{{ locale.t(p) }}</p>
            }
          </div>
          <aside class="about__aside card">
            <p class="about__sabbatical-label">{{ sabbatical.start }} – {{ sabbatical.end }}</p>
            <h3>{{ locale.t(sabbatical.title) }}</h3>
            <p class="about__sabbatical-sub">{{ locale.t(sabbatical.subtitle) }}</p>
            <p>{{ locale.t(sabbatical.body) }}</p>
            <a href="#personal" class="about__link">→ {{ locale.ui('nav_personal') }}</a>
          </aside>
        </div>
      </div>
    </section>
  `,
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  protected readonly locale = inject(LocaleService);
  protected readonly paragraphs = aboutParagraphs;
  protected readonly sabbatical = sabbatical;
}
