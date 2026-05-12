import { isPlatformBrowser } from '@angular/common';
import { Directive, HostListener, PLATFORM_ID, inject } from '@angular/core';

@Directive({
  selector: 'a[href]',
  standalone: true,
})
export class AnchorScrollDirective {
  private readonly platformId = inject(PLATFORM_ID);

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const anchor = event.currentTarget as HTMLAnchorElement;
    const href = anchor.getAttribute('href');
    if (!href || !href.startsWith('#') || href.length < 2) return;

    const id = decodeURIComponent(href.slice(1));
    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    history.pushState(null, '', '#' + id);
  }
}
