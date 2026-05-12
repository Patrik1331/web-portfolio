import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AnchorScrollDirective } from '../../components/anchor-scroll.directive';
import { workExperience } from '../../data/experience.data';
import { sabbatical } from '../../data/about.data';
import { LocaleService } from '../../services/locale.service';
import type { I18nList, I18nString, WorkExperience } from '../../models/types';

interface TimelineItem {
  id: string;
  isSabbatical: boolean;
  start: string;
  end: string;
  startKey: number;
  title: I18nString;
  subtitle?: string;
  subtitleI18n?: I18nString;
  location?: I18nString;
  description?: I18nString;
  body?: I18nString;
  highlights?: I18nList;
  contact?: { name: string; email: string };
}

function toKey(date: string): number {
  // 'MM/YYYY' → YYYYMM
  const [mm, yyyy] = date.split('/');
  return Number(yyyy) * 100 + Number(mm);
}

function fromWork(job: WorkExperience): TimelineItem {
  return {
    id: job.id,
    isSabbatical: false,
    start: job.start,
    end: job.end,
    startKey: toKey(job.start),
    title: job.role,
    subtitle: job.company,
    location: job.location,
    description: job.description,
    highlights: job.highlights,
    contact: job.contact,
  };
}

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
          @for (item of items; track item.id) {
            <li class="timeline__item">
              <div
                class="timeline__dot"
                [class.timeline__dot--teal]="item.isSabbatical"
                aria-hidden="true"></div>
              <article
                class="timeline__card card"
                [class.timeline__card--sabbatical]="item.isSabbatical">
                <header class="timeline__head">
                  <div>
                    <h3>{{ locale.t(item.title) }}</h3>
                    @if (item.subtitle) {
                      <p class="timeline__company">{{ item.subtitle }}</p>
                    } @else if (item.subtitleI18n) {
                      <p class="timeline__company">{{ locale.t(item.subtitleI18n) }}</p>
                    }
                  </div>
                  <p class="timeline__dates">{{ item.start }} – {{ item.end }}</p>
                </header>
                @if (item.location) {
                  <p class="timeline__meta">{{ locale.t(item.location) }}</p>
                }
                @if (item.description) {
                  <p>{{ locale.t(item.description) }}</p>
                }
                @if (item.body) {
                  <p>{{ locale.t(item.body) }}</p>
                }
                @if (item.highlights) {
                  <ul class="timeline__highlights">
                    @for (h of locale.tList(item.highlights); track h) {
                      <li>{{ h }}</li>
                    }
                  </ul>
                }
                @if (item.contact) {
                  <p class="timeline__contact">
                    <strong>{{ locale.ui('label_contact_ref') }}:</strong>
                    {{ item.contact.name }} —
                    <a [href]="'mailto:' + item.contact.email">{{ item.contact.email }}</a>
                  </p>
                }
                @if (item.isSabbatical) {
                  <a href="#personal" class="timeline__link">→ {{ locale.ui('nav_personal') }}</a>
                }
              </article>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
  styleUrl: './experience.component.scss',
})
export class ExperienceComponent {
  protected readonly locale = inject(LocaleService);
  protected readonly items: readonly TimelineItem[] = [
    ...workExperience.map(fromWork),
    {
      id: 'sabbatical',
      isSabbatical: true,
      start: sabbatical.start,
      end: sabbatical.end,
      startKey: toKey(sabbatical.start),
      title: sabbatical.title,
      subtitleI18n: sabbatical.subtitle,
      body: sabbatical.body,
    } satisfies TimelineItem,
  ].sort((a, b) => b.startKey - a.startKey);
}
