import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, HostListener, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { profile } from '../../data/profile.data';
import { LocaleService } from '../../services/locale.service';
import { AnchorScrollDirective } from '../anchor-scroll.directive';
import { LangSwitchComponent } from '../lang-switch/lang-switch.component';

interface NavItem {
  href: string;
  key: 'nav_about' | 'nav_skills' | 'nav_experience' | 'nav_personal' | 'nav_projects' | 'nav_education' | 'nav_contact';
}

@Component({
  selector: 'app-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LangSwitchComponent, AnchorScrollDirective],
  template: `
    <header class="header" [class.is-scrolled]="scrolled()">
      <div class="container header__inner">
        <a class="header__brand" href="#top" aria-label="Patrik Karabinoš">
          <span class="header__initials" aria-hidden="true">PK</span>
          <span class="header__name">{{ profile.name }}</span>
        </a>
        <nav class="header__nav" [class.is-open]="menuOpen()" aria-label="Primary">
          @for (item of nav; track item.href) {
            <a class="header__link" [href]="item.href" (click)="closeMenu()">{{ locale.ui(item.key) }}</a>
          }
        </nav>
        <div class="header__tools">
          <app-lang-switch />
          <button
            type="button"
            class="header__burger"
            [attr.aria-expanded]="menuOpen()"
            aria-label="Menu"
            (click)="toggleMenu()">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  `,
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit {
  protected readonly locale = inject(LocaleService);
  protected readonly profile = profile;
  protected readonly scrolled = signal(false);
  protected readonly menuOpen = signal(false);
  private readonly platformId = inject(PLATFORM_ID);

  protected readonly nav: readonly NavItem[] = [
    { href: '#about', key: 'nav_about' },
    { href: '#skills', key: 'nav_skills' },
    { href: '#experience', key: 'nav_experience' },
    { href: '#personal', key: 'nav_personal' },
    { href: '#projects', key: 'nav_projects' },
    { href: '#education', key: 'nav_education' },
    { href: '#contact', key: 'nav_contact' },
  ];

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.scrolled.set(window.scrollY > 16);
    }
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.scrolled.set(window.scrollY > 16);
    }
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }
  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
