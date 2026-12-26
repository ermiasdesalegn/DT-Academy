import { DEFAULT_SITE_CONTENT, siteForLocale, type IHomePage, type ISiteContent } from '@dt-academy/types';
import { useMemo } from 'react';
import { useSiteContent } from './useSiteContent';
import { useLocale } from './useT';

/** Bundled school photos now ship as WebP. Older saved content may still point at the original PNG/JPG files. */
const BUNDLED = /^\/images\/(arrival|classroom-hands|classroom-smiles|classroom-writing|grow|hero-classroom|hero-student|play-together|playground)\.(png|jpg)$/;

export function optimizedImage(src: string): string {
  return BUNDLED.test(src) ? src.replace(/\.(png|jpg)$/, '.webp') : src;
}

function optimizeHome(home: IHomePage): IHomePage {
  const o = optimizedImage;
  return {
    ...home,
    heroImage: o(home.heroImage),
    welcomeImage: o(home.welcomeImage),
    growImage: o(home.growImage),
    quoteImage: o(home.quoteImage),
    programImages: home.programImages.map(o) as IHomePage['programImages'],
    faceImages: home.faceImages.map(o) as IHomePage['faceImages'],
    yearbookImages: home.yearbookImages.map(o) as IHomePage['yearbookImages'],
    alumni: {
      ...home.alumni,
      stories: home.alumni.stories.map((s) => ({ ...s, photo: s.photo ? o(s.photo) : '' })),
      rounds: home.alumni.rounds.map((r) => ({ ...r, childPhoto: o(r.childPhoto), nowPhoto: r.nowPhoto ? o(r.nowPhoto) : '' })),
    },
  };
}

function optimizeSite(site: ISiteContent): ISiteContent {
  return {
    ...site,
    home: optimizeHome(site.home),
    blog: site.blog.map((post) => ({ ...post, image: optimizedImage(post.image) })),
  };
}

export function useLocalizedSite() {
  const locale = useLocale();
  const { data = DEFAULT_SITE_CONTENT, ...rest } = useSiteContent();
  const localized = useMemo(() => optimizeSite(siteForLocale(data, locale)), [data, locale]);
  return { ...rest, data: localized };
}
