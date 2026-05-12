import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { LocaleService } from '../../services/locale.service';
import { MetaService } from '../../services/meta.service';
import type { Locale } from '../../models/types';

import { HeroComponent } from '../../sections/hero/hero.component';
import { AboutComponent } from '../../sections/about/about.component';
import { SkillsComponent } from '../../sections/skills/skills.component';
import { ExperienceComponent } from '../../sections/experience/experience.component';
import { PersonalComponent } from '../../sections/personal/personal.component';
import { ProjectsComponent } from '../../sections/projects/projects.component';
import { EducationComponent } from '../../sections/education/education.component';
import { ContactComponent } from '../../sections/contact/contact.component';

@Component({
  selector: 'app-home',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ExperienceComponent,
    PersonalComponent,
    ProjectsComponent,
    EducationComponent,
    ContactComponent,
  ],
  template: `
    <app-hero />
    <app-about />
    <app-skills />
    <app-experience />
    <app-personal />
    <app-projects />
    <app-education />
    <app-contact />
  `,
})
export class HomeComponent implements OnInit {
  private readonly locale = inject(LocaleService);
  private readonly meta = inject(MetaService);
  private readonly route = inject(ActivatedRoute);
  private readonly platformId = inject(PLATFORM_ID);

  ngOnInit(): void {
    const routeLocale = this.route.snapshot.data['locale'] as Locale | undefined;
    if (routeLocale) {
      this.locale.setLocale(routeLocale);
    }
    this.meta.applyHome(this.locale.locale());
    if (isPlatformBrowser(this.platformId)) {
      this.meta.setJsonLd(this.locale.locale());
    }
  }
}
