import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { personalProjects } from '../../data/personal-projects.data';
import { LocaleService } from '../../services/locale.service';

@Component({
  selector: 'app-personal',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="personal" class="section">
      <div class="container">
        <header class="section-head">
          <h2>{{ locale.ui('section_personal') }}</h2>
          <div class="section-head__rule"></div>
          <p class="section-head__lede">{{ locale.ui('section_personal_lede') }}</p>
        </header>

        <div class="personal__grid">
          @for (proj of items; track proj.id) {
            <article class="card personal__card">
              <header class="personal__head">
                <h3>{{ locale.t(proj.name) }}</h3>
                <span class="tag tag--teal">{{ locale.t(proj.status) }}</span>
              </header>
              <p class="personal__summary">{{ locale.t(proj.summary) }}</p>
              <ul class="personal__highlights">
                @for (h of locale.tList(proj.highlights); track h) {
                  <li>{{ h }}</li>
                }
              </ul>
              @if (proj.focus) {
                <p class="personal__focus">
                  <strong>{{ locale.ui('label_focus') }}:</strong>
                  {{ locale.t(proj.focus) }}
                </p>
              }
              @if (proj.stack) {
                <ul class="personal__stack">
                  @for (s of proj.stack; track s) {
                    <li class="tag">{{ s }}</li>
                  }
                </ul>
              }
              @if (proj.link) {
                <p class="personal__link">
                  <a [href]="proj.link.url" target="_blank" rel="noopener">→ {{ proj.link.label }}</a>
                </p>
              }
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styleUrl: './personal.component.scss',
})
export class PersonalComponent {
  protected readonly locale = inject(LocaleService);
  protected readonly items = personalProjects;
}
