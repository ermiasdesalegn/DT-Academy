import { ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BLOG_CATEGORIES, DEFAULT_SITE_CONTENT, type BlogCategory, type IBlogPost } from '@dt-academy/types';
import { PageHero } from '../../components/site/kit';
import { useLocalizedSite } from '../../hooks/useLocalizedSite';
import { useFormat } from '../../hooks/useFormat';
import { useT } from '../../hooks/useT';
import { cn } from '../../lib/utils';

function categoryLabel(t: (key: string) => string, item: BlogCategory | 'All') {
  if (item === 'All') return t('blog.catAll');
  return t(`blog.${item}`);
}

export const CATEGORY_TONE: Record<BlogCategory, string> = {
  Notice: 'bg-school-maroon-soft text-school-maroon',
  'School life': 'bg-school-sun-soft text-[#8a5f05]',
  Academics: 'bg-school-sky-soft text-school-sky',
  Admissions: 'bg-school-leaf-soft text-school-leaf',
};

export function BlogPage() {
  const t = useT();
  const { date } = useFormat();
  const { data: site = DEFAULT_SITE_CONTENT } = useLocalizedSite();
  const all = site.blog ?? [];
  const [category, setCategory] = useState<(typeof BLOG_CATEGORIES)[number]>('All');
  const posts = useMemo(() => (category === 'All' ? all : all.filter((p) => p.category === category)), [all, category]);
  const featured = posts[0];
  const rest = posts.slice(1);

  return (
    <div>
      <PageHero eyebrow={t('blog.eyebrow')} title={t('blog.title')} intro={t('blog.intro')} tone="maroon" />

      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <div className="flex flex-wrap gap-2" role="group" aria-label={t('blog.eyebrow')}>
          {BLOG_CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={cn(
                'rounded-full px-5 py-2 text-base font-bold transition-colors',
                category === item ? 'bg-school-maroon text-white' : 'bg-white text-stone-600 ring-1 ring-stone-200 hover:text-school-ink'
              )}
            >
              {categoryLabel(t, item)}
            </button>
          ))}
        </div>
      </section>

      {featured ? (
        <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
          <Link to={`/blog/${featured.slug}`} className="group grid overflow-hidden rounded-[2.5rem] bg-white shadow-sm ring-1 ring-stone-200/70 lg:grid-cols-2">
            <div className="overflow-hidden">
              <img
                src={featured.image}
                alt=""
                className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105 lg:h-full lg:min-h-[400px]"
              />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <Meta post={featured} date={date(featured.date)} />
              <h2 className="font-display mt-4 text-3xl font-semibold leading-tight text-school-ink group-hover:text-school-maroon sm:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-stone-600">{featured.excerpt}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-base font-bold text-school-maroon">
                {t('blog.readNotice')}
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </section>
      ) : (
        <p className="mx-auto max-w-6xl px-4 py-16 text-lg text-stone-500 sm:px-6">{t('blog.empty')}</p>
      )}

      {rest.length > 0 ? (
        <section className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <ArticleCard key={post.slug} post={post} />
          ))}
        </section>
      ) : null}
      <div className="h-16" />
    </div>
  );
}

function Meta({ post, date }: { post: Pick<IBlogPost, 'category' | 'author'>; date: string }) {
  const t = useT();
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <span className={cn('rounded-full px-3 py-0.5 font-bold', CATEGORY_TONE[post.category])}>{t(`blog.${post.category}`)}</span>
      <span className="text-stone-500">
        {date} · {post.author}
      </span>
    </div>
  );
}

export function ArticleCard({ post }: { post: IBlogPost }) {
  const { date } = useFormat();
  return (
    <Link to={`/blog/${post.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-stone-200/70">
      <div className="overflow-hidden">
        <img src={post.image} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <Meta post={post} date={date(post.date)} />
        <h3 className="font-display mt-4 text-xl font-semibold leading-snug text-school-ink group-hover:text-school-maroon">{post.title}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-base leading-relaxed text-stone-600">{post.excerpt}</p>
      </div>
    </Link>
  );
}
