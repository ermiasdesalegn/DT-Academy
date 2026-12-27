import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLocalizedSite } from './useLocalizedSite';
import { useLocale, useT } from './useT';

/** Menu label for each public page, used as the browser tab title. */
const PAGE_LABEL: Record<string, string> = {
  '/about': 'nav.about',
  '/academics': 'nav.academics',
  '/admissions': 'nav.admissions',
  '/calendar': 'nav.calendar',
  '/parents': 'nav.parents',
  '/alumni': 'nav.alumni',
  '/blog': 'nav.news',
  '/posts': 'nav.news',
  '/service': 'nav.services',
  '/faq': 'nav.faq',
  '/contact': 'nav.contact',
};

/**
 * Keep the browser tab title and the html lang attribute in step with the page and language.
 * The server writes the first title for search engines and share previews; this follows the
 * visitor as they move around without reloading.
 */
export function usePageTitle(): void {
  const { pathname } = useLocation();
  const { data: site } = useLocalizedSite();
  const locale = useLocale();
  const t = useT();

  useEffect(() => {
    document.documentElement.lang = locale === 'am' ? 'am' : 'en';
  }, [locale]);

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const school = site.schoolName;
    let page: string | null = null;
    const post = /^\/blog\/([^/]+)$/.exec(path);
    if (post) {
      const slug = decodeURIComponent(post[1]);
      page = site.blog?.find((b) => b.slug === slug)?.title ?? null;
    } else if (PAGE_LABEL[path]) {
      page = t(PAGE_LABEL[path]);
    }
    document.title =
      path === '/' ? `${school} · ${t('seo.homeTitle', { city: site.city })}` : page ? `${page} · ${school}` : school;
  }, [pathname, site, t]);
}
