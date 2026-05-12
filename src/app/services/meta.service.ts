import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { profile } from '../data/profile.data';
import type { Locale } from '../models/types';

@Injectable({ providedIn: 'root' })
export class MetaService {
  private readonly meta = inject(Meta);
  private readonly titleSvc = inject(Title);
  private readonly doc = inject(DOCUMENT);

  applyHome(locale: Locale): void {
    const title = locale === 'sk'
      ? `${profile.name} — DevSecOps inžinier · DevOps & Java`
      : `${profile.name} — DevSecOps Engineer · DevOps & Java`;
    const description = profile.tagline[locale];

    this.titleSvc.setTitle(title);
    this.upsert('description', description);
    this.upsert('og:title', title, 'property');
    this.upsert('og:description', description, 'property');
    this.upsert('og:locale', locale === 'sk' ? 'sk_SK' : 'en_US', 'property');
  }

  upsert(name: string, content: string, attr: 'name' | 'property' = 'name'): void {
    const selector = `${attr}="${name}"`;
    if (this.meta.getTag(selector)) {
      this.meta.updateTag({ [attr]: name, content });
    } else {
      this.meta.addTag({ [attr]: name, content });
    }
  }

  setJsonLd(locale: Locale): void {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.name,
      jobTitle: profile.role[locale],
      email: `mailto:${profile.email}`,
      telephone: profile.phone,
      url: 'https://karabinos.dev/',
      image: 'https://karabinos.dev/assets/headshot.jpg',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Žilina',
        addressCountry: 'SK',
      },
      sameAs: [profile.linkedin, profile.github],
      knowsLanguage: ['sk', 'en', 'de'],
    };

    const existing = this.doc.getElementById('person-jsonld');
    if (existing) existing.remove();
    const script = this.doc.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'person-jsonld';
    script.text = JSON.stringify(data);
    this.doc.head.appendChild(script);
  }
}
