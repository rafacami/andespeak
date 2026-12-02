import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, type MetaDefinition, Title } from '@angular/platform-browser';
import type { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { isLang, type Lang, SITE_CONFIG } from '../../site.config';
import { LanguageService } from '../i18n/language.service';
import type { AppRouteData } from '../routing/app-route-data';
import { absoluteUrl, type JsonLd, organizationSchema, serializeJsonLd } from './structured-data';

/** Markiert Elemente im `<head>`, die dieser Service verwaltet (auch nach Prerendering/Hydration). */
const MANAGED_ATTR = 'data-ap-seo';
/** JSON-LD, das eine Seite selbst setzt (z. B. Expeditionen); überlebt `update()` der Navigation. */
const PAGE_ATTR = 'data-ap-seo-page';
const SHARE_IMAGE = { width: '1200', height: '630' } as const;

/** Alles, was der Service für eine Seite braucht – aus Routendaten und URL abgeleitet. */
export interface SeoPage {
  readonly data: AppRouteData;
  readonly lang: Lang;
  /** Pfad ohne Sprachpräfix, z. B. `expeditionen` oder `''` für die Startseite */
  readonly path: string;
}

/**
 * Setzt pro Seite und Sprache Title, Meta-Description, Robots, Canonical, hreflang,
 * Open Graph/Twitter und JSON-LD. Quelle: Routendaten (`AppRouteData`), Übersetzungen, `SITE_CONFIG`.
 * Wird bei jeder Navigation über `SeoTitleStrategy` aufgerufen – Seiten müssen nichts tun.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly transloco = inject(TranslocoService);
  private readonly language = inject(LanguageService);
  private readonly site = SITE_CONFIG;

  /** Aus dem Router-Zustand: tiefste Route mit `AppRouteData`, Sprache und Pfad ohne Präfix. */
  updateFromRouter(snapshot: RouterStateSnapshot): void {
    const page = this.resolvePage(snapshot);
    if (page) {
      this.update(page);
    }
  }

  update({ data, lang, path }: SeoPage): void {
    const title = this.transloco.translate(data.titleKey, {}, lang);
    const description = this.transloco.translate(data.descriptionKey, {}, lang);
    const noindex = data.seo?.noindex ?? false;
    const url = this.pageUrl(lang, path);

    this.title.setTitle(title);
    this.setMeta({ name: 'description', content: description });
    this.setMeta(noindex ? { name: 'robots', content: 'noindex, follow' } : null, "name='robots'");

    this.removeManaged('link');
    if (!noindex) {
      this.addLink({ rel: 'canonical', href: url });
      for (const alt of this.site.languages) {
        this.addLink({ rel: 'alternate', hreflang: alt, href: this.pageUrl(alt, path) });
      }
      this.addLink({
        rel: 'alternate',
        hreflang: 'x-default',
        href: this.pageUrl(this.site.defaultLang, path),
      });
    }

    this.setOpenGraph({ title, description, url, lang, image: data.seo?.ogImage });
    this.setStructuredData(
      data.seo?.schema === 'organization' ? organizationSchema(this.site, lang) : null,
    );
  }

  /**
   * JSON-LD aus den Routendaten (z. B. Organisation). Ersetzt das bisherige; wird bei jeder
   * Navigation neu gesetzt. Daten einer Seite gehören in `setPageStructuredData`.
   */
  setStructuredData(data: JsonLd | readonly JsonLd[] | null): void {
    this.removeManaged('script');
    if (!data) {
      return;
    }
    this.appendJsonLd(data, MANAGED_ATTR);
  }

  private appendJsonLd(data: JsonLd | readonly JsonLd[], marker: string): void {
    const script = this.document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute(marker, '');
    script.textContent = serializeJsonLd(data);
    this.document.head.appendChild(script);
  }

  /**
   * JSON-LD aus den Daten einer Seite (z. B. `TouristTrip` je Expedition). Getrennt vom JSON-LD der
   * Routendaten, damit die Reihenfolge von Navigation und Datenladen keine Rolle spielt.
   * Die Seite ersetzt es bei neuen Daten und entfernt es mit `null` beim Verlassen.
   */
  setPageStructuredData(data: JsonLd | readonly JsonLd[] | null): void {
    this.document.head.querySelectorAll(`script[${PAGE_ATTR}]`).forEach((el) => el.remove());
    if (data) {
      this.appendJsonLd(data, PAGE_ATTR);
    }
  }

  /** Absolute URL einer Seite, ohne abschliessenden Slash: `https://…/de/expeditionen`. */
  pageUrl(lang: Lang, path: string): string {
    return `${this.site.baseUrl}/${lang}${path ? `/${path}` : ''}`;
  }

  private resolvePage(snapshot: RouterStateSnapshot): SeoPage | null {
    let leaf: ActivatedRouteSnapshot = snapshot.root;
    while (leaf.firstChild) {
      leaf = leaf.firstChild;
    }
    const data = [...leaf.pathFromRoot]
      .reverse()
      .map((r) => r.data)
      .find(isAppRouteData);
    if (!data) {
      return null;
    }
    const segments = leaf.pathFromRoot.flatMap((r) => r.url.map((s) => s.path));
    const [first, ...rest] = segments;
    const lang = isLang(first) ? first : this.language.lang();
    return { data, lang, path: (isLang(first) ? rest : segments).join('/') };
  }

  private setOpenGraph(og: {
    title: string;
    description: string;
    url: string;
    lang: Lang;
    image?: string;
  }): void {
    const { locales } = this.site;
    const ogLocale = (lang: Lang): string => locales[lang].replace('-', '_');
    const image = absoluteUrl(this.site, og.image ?? this.site.defaultShareImage);

    const tags: Record<string, string> = {
      'og:type': 'website',
      'og:site_name': this.site.companyName,
      'og:title': og.title,
      'og:description': og.description,
      'og:url': og.url,
      'og:image': image,
      'og:image:width': SHARE_IMAGE.width,
      'og:image:height': SHARE_IMAGE.height,
      'og:locale': ogLocale(og.lang),
    };
    for (const [property, content] of Object.entries(tags)) {
      this.setMeta({ property, content }, `property='${property}'`);
    }

    // Mehrfach-Tag: erst alle entfernen, dann neu setzen
    while (this.meta.getTag("property='og:locale:alternate'")) {
      this.meta.removeTag("property='og:locale:alternate'");
    }
    this.meta.addTags(
      this.site.languages
        .filter((l) => l !== og.lang)
        .map((l) => ({ property: 'og:locale:alternate', content: ogLocale(l) })),
    );
    // Twitter/X liest Titel, Beschreibung und Bild aus Open Graph
    this.setMeta({ name: 'twitter:card', content: 'summary_large_image' });
  }

  /** `null` entfernt den Tag. */
  private setMeta(tag: MetaDefinition | null, selector?: string): void {
    if (tag) {
      this.meta.updateTag(tag, selector);
    } else if (selector) {
      this.meta.removeTag(selector);
    }
  }

  private addLink(attrs: Record<string, string>): void {
    const link = this.document.createElement('link');
    for (const [name, value] of Object.entries(attrs)) {
      link.setAttribute(name, value);
    }
    link.setAttribute(MANAGED_ATTR, '');
    this.document.head.appendChild(link);
  }

  private removeManaged(tag: 'link' | 'script'): void {
    this.document.head.querySelectorAll(`${tag}[${MANAGED_ATTR}]`).forEach((el) => el.remove());
  }
}

function isAppRouteData(data: unknown): data is AppRouteData {
  const d = data as Partial<AppRouteData> | undefined;
  return typeof d?.titleKey === 'string' && typeof d.descriptionKey === 'string';
}
