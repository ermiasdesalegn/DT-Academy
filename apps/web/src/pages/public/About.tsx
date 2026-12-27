import { DEFAULT_HOME_PAGE, DEFAULT_SITE_CONTENT } from '@dt-academy/types';
import { ArrowRight, Compass, Eye, Heart, Lightbulb, Sparkles, Star, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../../components/layouts/Reveal';
import { btn, PageHero, SectionHeading, SquiggleDoodle, StarDoodle } from '../../components/site/kit';
import { useLocalizedSite } from '../../hooks/useLocalizedSite';
import { useT } from '../../hooks/useT';
import { cn } from '../../lib/utils';

const VALUES = [
  { key: 'v1', Icon: Heart, tone: 'bg-school-maroon-soft text-school-maroon' },
  { key: 'v2', Icon: Lightbulb, tone: 'bg-school-sun-soft text-[#9a6a06]' },
  { key: 'v3', Icon: Users, tone: 'bg-school-sky-soft text-school-sky' },
  { key: 'v4', Icon: Star, tone: 'bg-school-leaf-soft text-school-leaf' },
];

export function AboutPage() {
  const t = useT();
  const { data: site = DEFAULT_SITE_CONTENT } = useLocalizedSite();
  const h = site.home ?? DEFAULT_HOME_PAGE;

  return (
    <div>
      <PageHero eyebrow={t('about.eyebrow')} title={t('about.title')} intro={t('about.intro')} tone="maroon" image={h.welcomeImage} />

      {/* Story */}
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <SectionHeading eyebrow={t('about.storyTitle')} tone="sky" title={site.schoolName} />
          <p className="mt-6 text-lg leading-relaxed text-stone-600">{site.aboutBody}</p>
          <p className="mt-4 text-lg leading-relaxed text-stone-600">{site.welcomeBody}</p>
        </Reveal>
        <Reveal delayMs={120} className="relative">
          <div className="grid grid-cols-2 gap-4">
            <img src={h.programImages[0]} alt="" loading="lazy" className="aspect-[3/4] w-full rounded-[2rem] object-cover shadow-lg" />
            <div className="grid gap-4 pt-10">
              <img src={h.programImages[1]} alt="" loading="lazy" className="aspect-square w-full rounded-[2rem] object-cover shadow-lg" />
              <img src={h.programImages[2]} alt="" loading="lazy" className="aspect-square w-full rounded-[2rem] object-cover shadow-lg" />
            </div>
          </div>
          <StarDoodle className="doodle-float absolute -left-4 -top-4 h-10 w-10 text-school-sun" />
        </Reveal>
      </section>

      {/* Mission & vision */}
      <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-20 sm:px-6 md:grid-cols-2">
        {[
          { Icon: Compass, title: t('about.missionTitle'), body: t('about.missionBody'), cls: 'bg-school-sky text-white', icon: 'bg-white/20' },
          { Icon: Eye, title: t('about.visionTitle'), body: t('about.visionBody'), cls: 'bg-school-sun text-school-ink', icon: 'bg-white/40' },
        ].map(({ Icon, title, body, cls, icon }, i) => (
          <Reveal key={title} delayMs={i * 100} className="h-full">
            <article className={cn('relative h-full overflow-hidden rounded-[2rem] p-9', cls)}>
              <span className={cn('flex h-14 w-14 items-center justify-center rounded-2xl', icon)}>
                <Icon size={28} />
              </span>
              <h2 className="font-display mt-6 text-3xl font-semibold">{title}</h2>
              <p className="mt-3 text-lg leading-relaxed opacity-90">{body}</p>
              <SquiggleDoodle className="absolute -right-6 bottom-6 h-6 w-32 opacity-30" />
            </article>
          </Reveal>
        ))}
      </section>

      {/* Values */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <SectionHeading align="center" eyebrow={t('about.eyebrow')} tone="leaf" title={t('about.valuesTitle')} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ key, Icon, tone }, i) => (
            <Reveal key={key} delayMs={i * 70} className="h-full">
              <article className="h-full rounded-[2rem] border-2 border-stone-200/80 bg-white p-7 text-center">
                <span className={cn('mx-auto flex h-16 w-16 items-center justify-center rounded-full', tone)}>
                  <Icon size={28} />
                </span>
                <h3 className="font-display mt-5 text-2xl font-semibold text-school-ink">{t(`about.${key}t`)}</h3>
                <p className="mt-2 text-base leading-relaxed text-stone-600">{t(`about.${key}b`)}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* At a glance */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="rounded-[2.5rem] bg-school-leaf px-6 py-12 text-white sm:px-12">
          <h2 className="font-display text-center text-3xl font-semibold">{t('about.glanceTitle')}</h2>
          <dl className="mt-10 grid grid-cols-2 gap-8 lg:grid-cols-4">
            {h.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse text-center">
                <dt className="mt-1 text-sm font-semibold text-white/80">{s.label}</dt>
                <dd className="font-display text-3xl font-semibold sm:text-4xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* A word from the school */}
      <section className="mx-auto max-w-4xl px-4 pb-24 sm:px-6">
        <Reveal>
          <figure className="relative rounded-[2.5rem] bg-white p-10 text-center shadow-sm ring-1 ring-stone-200/70 sm:p-14">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-school-maroon text-white">
              <Sparkles size={26} />
            </span>
            <h2 className="font-display mt-6 text-3xl font-semibold text-school-ink">{t('about.leaderTitle')}</h2>
            <blockquote className="mt-5 text-xl leading-relaxed text-stone-700">“{t('about.leaderBody')}”</blockquote>
            <figcaption className="font-display mt-6 text-lg font-semibold text-school-maroon">— {t('about.leaderName')}</figcaption>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/admissions" className={btn.primary}>
                {t('site.applyNow')}
                <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className={btn.ghost}>
                {t('nav.contact')}
              </Link>
            </div>
          </figure>
        </Reveal>
      </section>
    </div>
  );
}
