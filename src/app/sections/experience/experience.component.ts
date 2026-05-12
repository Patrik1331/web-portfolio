import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AnchorScrollDirective } from '../../components/anchor-scroll.directive';
import { workExperience } from '../../data/experience.data';
import { sabbatical } from '../../data/about.data';
import { LocaleService } from '../../services/locale.service';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [AnchorScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="experience" class="section section--alt">
      <div class="container">
        <header class="section-head">
          <h2>{{ locale.ui('section_experience') }}</h2>
          <div class="section-head__rule"></div>
        </header>

        <ol class="timeline">
          @for (job of items; track job.id) {
            <li class="timeline__item">
              <div class="timeline__dot" aria-hidden="true"></div>
              <article class="timeline__card card">
                <header class="timeline__head">
                  <div>
                    <h3>{{ locale.t(job.role) }}</h3>
                    <p class="timeline__company">{{ job.company }}</p>
                  </div>
                  <p class="timeline__dates">{{ job.start }} – {{ job.end }}</p>
                </header>
                <p class="timeline__meta">{{ locale.t(job.location) }}</p>
                @if (job.description) {
                  <p>{{ locale.t(job.description) }}</p>
                }
                @if (job.highlights) {
                  <ul class="timeline__highlights">
                    @for (h of locale.tList(job.highlights); track h) {
                      <li>{{ h }}</li>
                    }
                  </ul>
                }
                @if (job.contact) {
                  <p class="timeline__contact">
                    <strong>{{ locale.ui('label_contact_ref') }}:</strong>
                    {{ job.contact.name }} —
                    <a [href]="'mailto:' + job.contact.email">{{ job.contact.email }}</a>
                  </p>
                }
              </article>
            </li>
          }
          <li class="timeline__item timeline__item--sabbatical">
            <div class="timeline__dot timeline__dot--teal" aria-hidden="true"></div>
            <article class="timeline__card card timeline__card--sabbatical">
              <header class="timeline__head">
                <div>
                  <h3>{{ locale.t(sabbatical.title) }}</h3>
                  <p class="timeline__company">{{ locale.t(sabbatical.subtitle) }}</p>
                </div>
                <p class="timeline__dates">{{ sabbatical.start }} – {{ sabbatical.end }}</p>
              </header>
              <p>{{ locale.t(sabbatical.body) }}</p>
              <a href="#personal" class="timeline__link">→ {{ locale.ui('nav_personal') }}</a>
            </article>
          </li>
        </ol>
      </div>
    </section>
  `,
  styleUrl: './experience.component.scss',
})
export class ExperienceComponent {
  protected readonly locale = inject(LocaleService);
  protected readonly items = workExperience;
  protected readonly sabbatical = sabbatical;
}
