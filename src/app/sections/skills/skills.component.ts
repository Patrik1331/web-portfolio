import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { skills } from '../../data/skills.data';
import { LocaleService } from '../../services/locale.service';

@Component({
  selector: 'app-skills',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="skills" class="section">
      <div class="container">
        <header class="section-head">
          <h2>{{ locale.ui('section_skills') }}</h2>
          <div class="section-head__rule"></div>
        </header>

        <div class="skills__grid">
          @for (cat of categories; track cat.id) {
            <article class="skills__card card">
              <h3>{{ locale.t(cat.label) }}</h3>
              <ul class="skills__list">
                @for (item of cat.items; track item) {
                  <li class="tag">{{ item }}</li>
                }
              </ul>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styleUrl: './skills.component.scss',
})
export class SkillsComponent {
  protected readonly locale = inject(LocaleService);
  protected readonly categories = skills;
}
