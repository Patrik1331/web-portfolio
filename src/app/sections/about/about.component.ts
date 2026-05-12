import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { aboutParagraphs } from '../../data/about.data';
import { LocaleService } from '../../services/locale.service';

@Component({
  selector: 'app-about',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="about" class="section section--alt">
      <div class="container">
        <header class="section-head">
          <h2>{{ locale.ui('section_about') }}</h2>
          <div class="section-head__rule"></div>
        </header>
        <div class="about__copy">
          @for (p of paragraphs; track p) {
            <p>{{ locale.t(p) }}</p>
          }
        </div>
      </div>
    </section>
  `,
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  protected readonly locale = inject(LocaleService);
  protected readonly paragraphs = aboutParagraphs;
}
