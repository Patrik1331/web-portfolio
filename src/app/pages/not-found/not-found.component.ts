import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocaleService } from '../../services/locale.service';

@Component({
  selector: 'app-not-found',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section class="section">
      <div class="container" style="text-align: center;">
        <h1>404</h1>
        <p>{{ msg() }}</p>
        <a class="btn btn--primary" routerLink="/">{{ home() }}</a>
      </div>
    </section>
  `,
})
export class NotFoundComponent {
  private readonly locale = inject(LocaleService);
  protected readonly msg = computed(() =>
    this.locale.locale() === 'sk' ? 'Stránka sa nenašla.' : 'Page not found.',
  );
  protected readonly home = computed(() =>
    this.locale.locale() === 'sk' ? 'Späť na úvod' : 'Back to home',
  );
}
