import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { commercialProjects } from '../../data/commercial-projects.data';
import { LocaleService } from '../../services/locale.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="projects" class="section section--alt">
      <div class="container">
        <header class="section-head">
          <h2>{{ locale.ui('section_projects') }}</h2>
          <div class="section-head__rule"></div>
          <p class="section-head__lede">{{ locale.ui('section_projects_lede') }}</p>
        </header>

        <div class="projects__grid">
          @for (p of items; track p.id) {
            <article class="card projects__card">
              <header class="projects__head">
                <div>
                  <h3>{{ locale.t(p.name) }}</h3>
                  @if (p.client) {
                    <p class="projects__client">{{ locale.t(p.client) }}</p>
                  }
                </div>
                <p class="projects__dates">{{ p.start }} – {{ p.end }}</p>
              </header>
              <p class="projects__desc">{{ locale.t(p.description) }}</p>
              <p class="projects__role"><strong>{{ locale.ui('label_role') }}:</strong> {{ locale.t(p.contribution) }}</p>
              <ul class="projects__stack">
                @for (s of p.stack; track s) {
                  <li class="tag">{{ s }}</li>
                }
              </ul>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  protected readonly locale = inject(LocaleService);
  protected readonly items = commercialProjects;
}
