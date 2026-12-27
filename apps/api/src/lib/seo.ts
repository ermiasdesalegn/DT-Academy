import fs from 'node:fs';
import path from 'node:path';
import type { Express, Request, Response } from 'express';
import { DEFAULT_SITE_CONTENT, type ISiteContent } from '@dt-academy/types';
import { loadSiteContent } from '../controllers/siteContentController';
import { schoolCalendarIcs } from './calendarIcs';

/**
 * Search and share-preview support for the public website.
 *
 * Telegram, Facebook and search engines read the HTML before any JavaScript runs,
 * so the server writes each page's title, description and preview tags into
 * index.html, and serves robots.txt and sitemap.xml.
 */

interface PageMeta {
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article';
  published?: string;
}

const SHARE_IMAGE = '/images/share-preview.jpg';
const SHARE_IMAGE_ALT = 'Pupils in uniform smiling in a DT Academy classroom';

/** Public pages that belong in the sitemap, with what a search result or share card should say. */
const PUBLIC_PAGES: Record<string, (s: ISiteContent) => PageMeta> = {
  '/': (s) => ({
    title: `${s.schoolName} · Kindergarten to Grade 8 in ${s.city}`,
    description: `${s.schoolName} is a Kindergarten to Grade 8 school in ${s.city}, ${s.country}. See our classes, admissions, school calendar and news, and how to visit.`,
  }),
  '/about': (s) => ({
    title: `About us · ${s.schoolName}`,
    description: `The story, values and teachers of ${s.schoolName}, a KG to Grade 8 school in ${s.city}, ${s.country}.`,
  }),
  '/academics': (s) => ({
    title: `Academics · ${s.schoolName}`,
    description: `What children learn at ${s.schoolName}, from Kindergarten to Grade 8: subjects, classes and the school day.`,
  }),
  '/admissions': (s) => ({
    title: `Admissions · ${s.schoolName}`,
    description: `How to register your child at ${s.schoolName} in ${s.city}: steps, documents to bring and who to call.`,
  }),
  '/calendar': (s) => ({
    title: `School calendar · ${s.schoolName}`,
    description: `Term dates, holidays, exams and parent meetings at ${s.schoolName}.`,
  }),
  '/parents': (s) => ({
    title: `For parents · ${s.schoolName}`,
    description: `Supply lists for each class, the school uniform and the school rules at ${s.schoolName}.`,
  }),
  '/alumni': (s) => ({
    title: `Alumni · ${s.schoolName}`,
    description: `Stories from former pupils of ${s.schoolName}, and how to reconnect with the school or volunteer.`,
  }),
  '/blog': (s) => ({
    title: `News and notices · ${s.schoolName}`,
    description: `The latest notices and stories from ${s.schoolName} in ${s.city}.`,
  }),
  '/posts': (s) => ({
    title: `Posts · ${s.schoolName}`,
    description: `Posts and updates shared by ${s.schoolName}.`,
  }),
  '/service': (s) => ({
    title: `Services · ${s.schoolName}`,
    description: `Transport, meals and other services ${s.schoolName} offers families.`,
  }),
  '/faq': (s) => ({
    title: `Questions parents ask · ${s.schoolName}`,
    description: `Answers to common questions about ${s.schoolName}: admissions, the school day, uniforms and more.`,
  }),
  '/contact': (s) => ({
    title: `Contact and visit · ${s.schoolName}`,
    description: `Call, message or visit ${s.schoolName}. ${s.addressLine}. ${s.hours}.`,
  }),
};

/** App screens that need a login: kept out of search results. */
const PRIVATE_PREFIXES = ['/admin', '/portal', '/login', '/director', '/teacher', '/parent', '/student'];

const CONTENT_TTL_MS = 5 * 60 * 1000;
const CONTENT_WAIT_MS = 1500;

let cached: { at: number; content: ISiteContent } | null = null;
let loading: Promise<ISiteContent> | null = null;

/** Site content for page tags, never holding a page back for long while the database wakes. */
async function siteContent(): Promise<ISiteContent> {
  const fresh = cached && Date.now() - cached.at < CONTENT_TTL_MS;
  if (fresh && cached) return cached.content;
  if (!loading) {
    loading = loadSiteContent()
      .then((content) => {
        cached = { at: Date.now(), content };
        return content;
      })
      .finally(() => {
        loading = null;
      });
  }
  const fallback = cached?.content ?? DEFAULT_SITE_CONTENT;
  const timeout = new Promise<ISiteContent>((resolve) => setTimeout(() => resolve(fallback), CONTENT_WAIT_MS));
  return Promise.race([loading, timeout]);
}

/** The site's public address: PUBLIC_WEB_URL when set, otherwise the address the request came in on. */
export function siteOrigin(req: Request): string {
  const configured = process.env.PUBLIC_WEB_URL?.trim();
  if (configured) return configured.replace(/\/+$/, '');
  const forwarded = String(req.headers['x-forwarded-proto'] ?? '').split(',')[0].trim();
  const proto = forwarded || req.protocol;
  return `${proto}://${req.get('host') ?? 'localhost'}`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeXml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function absolute(origin: string, url: string): string {
  if (/^https?:\/\//i.test(url)) return url;
  return `${origin}${url.startsWith('/') ? '' : '/'}${url}`;
}

/**
 * A photo every share preview can show. Some apps skip WebP, so a bundled .webp photo is swapped
 * for its original .jpg or .png when that file ships too; anything else uses the school card.
 */
function shareImageFor(url: string | undefined, webDist: string): string {
  if (!url || !/\.(jpe?g|png|webp)(\?.*)?$/i.test(url)) return SHARE_IMAGE;
  const bundled = /^\/images\/([\w-]+)\.webp$/i.exec(url);
  if (!bundled) return url;
  for (const ext of ['jpg', 'jpeg', 'png']) {
    const original = `/images/${bundled[1]}.${ext}`;
    if (fs.existsSync(path.join(webDist, original))) return original;
  }
  return url;
}

function normalisePath(p: string): string {
  const trimmed = p.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

function isPrivate(p: string): boolean {
  return PRIVATE_PREFIXES.some((prefix) => p === prefix || p.startsWith(`${prefix}/`));
}

type Resolved = { status: number; meta: PageMeta; index: boolean; canonical: string | null };

function resolvePage(p: string, s: ISiteContent, webDist: string): Resolved {
  const page = PUBLIC_PAGES[p];
  if (page) return { status: 200, meta: page(s), index: true, canonical: p };

  const blogMatch = /^\/blog\/([^/]+)$/.exec(p);
  if (blogMatch) {
    const slug = decodeURIComponent(blogMatch[1]);
    const post = s.blog.find((b) => b.slug === slug);
    if (post) {
      return {
        status: 200,
        index: true,
        canonical: `/blog/${encodeURIComponent(post.slug)}`,
        meta: {
          title: `${post.title} · ${s.schoolName}`,
          description: post.excerpt,
          image: shareImageFor(post.image, webDist),
          type: 'article',
          published: post.date,
        },
      };
    }
  }

  const home = PUBLIC_PAGES['/'](s);
  if (isPrivate(p)) {
    return { status: 200, index: false, canonical: null, meta: { ...home, title: `Staff and family login · ${s.schoolName}` } };
  }
  return { status: 404, index: false, canonical: null, meta: { ...home, title: `Page not found · ${s.schoolName}` } };
}

/** Structured data so search engines can show the school's name, address and phone. */
function schoolJsonLd(origin: string, s: ISiteContent): string {
  const sameAs = [s.home.telegramUrl].filter((u) => /^https?:\/\//i.test(u));
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ElementarySchool',
    name: s.schoolName,
    url: `${origin}/`,
    logo: `${origin}/icon-512.png`,
    image: `${origin}${SHARE_IMAGE}`,
    telephone: s.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: s.addressLine,
      addressLocality: s.city,
      addressCountry: s.country,
    },
    ...(sameAs.length ? { sameAs } : {}),
  };
  // Stop a "</script>" inside the content from closing the tag early.
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function headTags(origin: string, p: string, r: Resolved, s: ISiteContent): string {
  const { meta } = r;
  const url = r.canonical ? `${origin}${r.canonical === '/' ? '/' : r.canonical}` : null;
  const image = absolute(origin, meta.image ?? SHARE_IMAGE);
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const tags = [
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${r.index ? 'index, follow' : 'noindex, nofollow'}" />`,
    url ? `<link rel="canonical" href="${escapeHtml(url)}" />` : '',
    `<meta property="og:site_name" content="${escapeHtml(s.schoolName)}" />`,
    `<meta property="og:type" content="${meta.type ?? 'website'}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${escapeHtml(url ?? `${origin}${p}`)}" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    image.endsWith(SHARE_IMAGE) ? `<meta property="og:image:width" content="1200" />` : '',
    image.endsWith(SHARE_IMAGE) ? `<meta property="og:image:height" content="630" />` : '',
    `<meta property="og:image:alt" content="${escapeHtml(image.endsWith(SHARE_IMAGE) ? SHARE_IMAGE_ALT : meta.title)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:locale:alternate" content="am_ET" />`,
    meta.published ? `<meta property="article:published_time" content="${escapeHtml(meta.published)}" />` : '',
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
    p === '/' ? `<script type="application/ld+json">${schoolJsonLd(origin, s)}</script>` : '',
  ];
  return tags.filter(Boolean).join('\n    ');
}

/** Swap the built page's default title and description for this page's own tags. */
export function renderIndex(template: string, origin: string, p: string, r: Resolved, s: ISiteContent): string {
  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(r.meta.title)}</title>`)
    .replace(/\s*<meta name="description"[^>]*>/, '')
    .replace(/\s*<\/head>/, `\n    ${headTags(origin, p, r, s)}\n  </head>`);
}

function robotsTxt(origin: string): string {
  return [
    'User-agent: *',
    'Allow: /',
    ...['/admin', '/portal', '/login', '/api/'].map((p) => `Disallow: ${p}`),
    '',
    `Sitemap: ${origin}/sitemap.xml`,
    '',
  ].join('\n');
}

function sitemapXml(origin: string, s: ISiteContent): string {
  const isoDay = (d: string) => (/^\d{4}-\d{2}-\d{2}/.test(d) ? d.slice(0, 10) : null);
  const entries: { loc: string; lastmod?: string | null; priority: string }[] = [
    ...Object.keys(PUBLIC_PAGES).map((p) => ({ loc: `${origin}${p}`, priority: p === '/' ? '1.0' : '0.7' })),
    ...s.blog.map((post) => ({
      loc: `${origin}/blog/${encodeURIComponent(post.slug)}`,
      lastmod: isoDay(post.date),
      priority: '0.5',
    })),
  ];
  const body = entries
    .map(
      (e) =>
        `  <url>\n    <loc>${escapeXml(e.loc)}</loc>\n${e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>\n` : ''}    <priority>${e.priority}</priority>\n  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

/**
 * Serve the built website with per-page tags, plus robots.txt and sitemap.xml.
 * Call after the /api routes and before the error handler.
 */
export function mountWebsite(app: Express, webDist: string): void {
  const indexPath = path.join(webDist, 'index.html');
  let template: string | null = null;
  const readTemplate = () => (template ??= fs.readFileSync(indexPath, 'utf8'));

  app.get('/robots.txt', (req: Request, res: Response) => {
    res.type('text/plain').set('Cache-Control', 'public, max-age=3600').send(robotsTxt(siteOrigin(req)));
  });

  app.get('/sitemap.xml', async (req: Request, res: Response) => {
    const s = await siteContent();
    res.type('application/xml').set('Cache-Control', 'public, max-age=3600').send(sitemapXml(siteOrigin(req), s));
  });

  app.get('/calendar.ics', async (req: Request, res: Response) => {
    const s = await siteContent();
    res
      .type('text/calendar; charset=utf-8')
      .set('Cache-Control', 'public, max-age=1800')
      .set('Content-Disposition', 'inline; filename="dt-academy-calendar.ics"')
      .send(schoolCalendarIcs(s.home?.events ?? [], { schoolName: s.schoolName || 'DT Academy', origin: siteOrigin(req) }));
  });

  app.get('*', async (req: Request, res: Response, next) => {
    if (req.path.startsWith('/api') || req.path === '/health') {
      next();
      return;
    }
    try {
      const p = normalisePath(req.path);
      const s = await siteContent();
      const resolved = resolvePage(p, s, webDist);
      const html = renderIndex(readTemplate(), siteOrigin(req), p, resolved, s);
      res.status(resolved.status).type('html').set('Cache-Control', 'no-cache').send(html);
    } catch (err) {
      next(err);
    }
  });
}
