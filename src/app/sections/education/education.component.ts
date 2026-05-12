import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { education, languages, interests, volunteer } from '../../data/education.data';
import { LocaleService } from '../../services/locale.service';

@Component({
  selector: 'app-education',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="education" class="section">
      <div class="container education__grid">
        <div>
          <header class="section-head">
            <h2>{{ locale.ui('section_education') }}</h2>
            <div class="section-head__rule"></div>
          </header>
          <ul class="edu__list">
            @for (e of education; track e.id) {
              <li class="edu__item card">
                <h3>{{ locale.t(e.degree) }}</h3>
                <p class="edu__school">{{ locale.t(e.school) }}</p>
                <p class="edu__meta">{{ e.start }} – {{ e.end }} · {{ locale.t(e.location) }}</p>
              </li>
            }
          </ul>
        </div>

        <div>
          <header class="section-head">
            <h2>{{ locale.ui('section_languages') }}</h2>
            <div class="section-head__rule"></div>
          </header>
          <ul class="lang__list">
            @for (l of languages; track $index) {
              <li class="lang__item">
                <span class="lang__name">{{ locale.t(l.language) }}</span>
                <span class="lang__level">{{ locale.t(l.level) }}</span>
              </li>
            }
          </ul>
        </div>
      </div>

      <div class="container education__grid education__grid--bottom">
        <div>
          <header class="section-head">
            <h2>{{ locale.ui('section_volunteer') }}</h2>
            <div class="section-head__rule"></div>
          </header>
          @for (v of volunteer; track $index) {
            <article class="card volunteer__card">
              <h3>{{ locale.t(v.role) }}</h3>
              <p class="volunteer__org">{{ locale.t(v.org) }}</p>
              <p class="edu__meta">{{ v.start }} – {{ v.end }} · {{ v.location }}</p>
              <ul class="volunteer__list">
                @for (h of locale.tList(v.highlights); track h) {
                  <li>{{ h }}</li>
                }
              </ul>
            </article>
          }
        </div>

        <div>
          <header class="section-head">
            <h2>{{ locale.ui('section_interests') }}</h2>
            <div class="section-head__rule"></div>
          </header>
          <ul class="interests">
            @for (i of interestsList(); track i) {
              <li class="tag tag--teal">{{ i }}</li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
  styleUrl: './education.component.scss',
})
export class EducationComponent {
  protected readonly locale = inject(LocaleService);
  protected readonly education = education;
  protected readonly languages = languages;
  protected readonly volunteer = volunteer;
  interestsList = () => interests[this.locale.locale()];
}
