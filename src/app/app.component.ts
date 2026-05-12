import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LocaleService } from './services/locale.service';
import { AnchorScrollDirective } from './components/anchor-scroll.directive';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, AnchorScrollDirective],
  template: `
    <a class="skip-link" href="#main">{{ locale.ui('skip_to_content') }}</a>
    <app-header />
    <main id="main" class="main">
      <router-outlet />
    </main>
    <app-footer />
  `,
})
export class AppComponent implements OnInit {
  protected readonly locale = inject(LocaleService);

  ngOnInit(): void {
    this.locale.initFromStorage();
  }
}
