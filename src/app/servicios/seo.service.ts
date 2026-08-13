import { Injectable, inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { environment } from '../../environments/environment';
import { isBrowser } from '@utils/platform';

export interface SeoData {
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article' | 'profile';
  slug?: string;
}

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  private title = inject(Title);
  private meta = inject(Meta);

  private baseUrl = environment.urlWeb;

  updateMetaTags(data: SeoData) {
    const { title, description, image, type = 'website', slug } = data;
    const fullImageUrl = image ? `${this.baseUrl}/${image}` : `${this.baseUrl}/assets/images/logo.png`;
    const url = slug ? `${this.baseUrl}/${slug}` : (isBrowser() ? window.location.href : this.baseUrl);

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'theme-color', content: '#ff0103' });

    // Open Graph
    this.meta.updateTag({ property: 'og:type', content: type });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:image', content: fullImageUrl });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:locale', content: 'es_VE' });
    this.meta.updateTag({ property: 'og:site_name', content: 'Fondo Interactivo de Negocios' });

    // Twitter
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.meta.updateTag({ name: 'twitter:image', content: fullImageUrl });

    // Canonical
    this.setCanonical(url);
  }

  setCanonical(url: string) {
    if (!isBrowser()) return;
    const existing = document.querySelector("link[rel='canonical']");
    if (existing) {
      existing.setAttribute('href', url);
    } else {
      const link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      link.setAttribute('href', url);
      document.head.appendChild(link);
    }
  }

  resetMetaTags() {
    this.title.setTitle('Fondo Interactivo de Negocios');
    this.meta.updateTag({ name: 'description', content: 'Plataforma para el crecimiento profesional y empresarial. Conecta con expertos, accede a formación y encuentra oportunidades de negocio.' });
    this.meta.updateTag({ property: 'og:title', content: 'Fondo Interactivo de Negocios' });
    this.meta.updateTag({ property: 'og:description', content: 'Plataforma para el crecimiento profesional y empresarial. Conecta con expertos, accede a formación y encuentra oportunidades de negocio.' });
    this.meta.updateTag({ property: 'og:image', content: `${this.baseUrl}/assets/images/logo.png` });
    this.meta.updateTag({ property: 'og:url', content: this.baseUrl });
  }
}
