import { DEFAULT_SITE_CONTENT } from '@dt-academy/types';
import { ArrowLeft } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { SectionHeading, StarDoodle } from '../../components/site/kit';
import { useLocalizedSite } from '../../hooks/useLocalizedSite';
import { useFormat } from '../../hooks/useFormat';
import { useT } from '../../hooks/useT';
import { cn } from '../../lib/utils';
import { ShareRow } from '../../components/site/ShareRow';
import { ArticleCard, CATEGORY_TONE } from './Blog';

export function BlogPostPage() {
  const t = useT();
  const { date } = useFormat();
  const { slug } = useParams();
  const { data: site = DEFAULT_SITE_CONTENT } = useLocalizedSite();
  const posts = site.blog ?? [];
  const post = slug ? posts.find((p) => p.slug === slug) : undefined;

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div>
      <article>
        <header className="relative mx-auto max-w-3xl px-4 pb-10 pt-12 sm:px-6">
          <StarDoodle className="doodle-float absolute right-6 top-14 h-9 w-9 text-school-sun" />
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-school-ink ring-1 ring-stone-200 hover:text-school-maroon"
          >
            <ArrowLeft size={16} />
            {t('blog.allNotices')}
          </Link>
          <p className="mt-8">
            <span className={cn('rounded-full px-3 py-1 text-sm font-bold', CATEGORY_TONE[post.category])}>{t(`blog.${post.category}`)}</span>
          </p>
          <h1 className="font-display mt-5 text-4xl font-semibold leading-tight text-school-ink sm:text-5xl">{post.title}</h1>
          <p className="mt-4 text-base font-semibold text-stone-500">
            {date(post.date)} · {post.author}
          </p>
        </header>
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <img src={post.image} alt="" className="aspect-[16/8] w-full rounded-[2.5rem] object-cover shadow-lg" />
        </div>
        <div className="mx-auto max-w-3xl space-y-6 px-4 py-14 text-lg leading-[1.8] text-stone-700 sm:px-6">
          {post.paragraphs.map((p, i) => (
            <p key={i} className={cn(i === 0 && 'text-xl font-semibold text-school-ink')}>
              {p}
            </p>
          ))}
          <ShareRow title={post.title} />
        </div>
      </article>
      {more.length > 0 ? (
        <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
          <SectionHeading eyebrow={t('blog.eyebrow')} tone="maroon" title={t('blog.moreFromOffice')} />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {more.map((item) => (
              <ArticleCard key={item.slug} post={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
