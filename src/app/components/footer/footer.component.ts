import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { profile } from '../../data/profile.data';
import { LocaleService } from '../../services/locale.service';
import { LangSwitchComponent } from '../lang-switch/lang-switch.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LangSwitchComponent],
  template: `
    <footer class="footer">
      <div class="container footer__inner">
        <div>
          <p class="footer__copy">© {{ year }} {{ profile.name }}</p>
          <p class="footer__credit">{{ locale.ui('footer_copyright') }}</p>
        </div>
        <div class="footer__right">
          <a [href]="'mailto:' + profile.email">{{ profile.email }}</a>
          <a [href]="profile.linkedin" target="_blank" rel="noopener">LinkedIn</a>
          <a [href]="profile.github" target="_blank" rel="noopener">GitHub</a>
          <app-lang-switch />
        </div>
      </div>
    </footer>
  `,
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  protected readonly locale = inject(LocaleService);
  protected readonly profile = profile;
  protected readonly year = new Date().getFullYear();
}
