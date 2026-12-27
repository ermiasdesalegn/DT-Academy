import { DEFAULT_HOME_PAGE, DEFAULT_SITE_CONTENT } from '@dt-academy/types';
import { ArrowRight, BookOpenCheck, Bus, Flag, Palette, Sun, Utensils } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../../components/layouts/Reveal';
import { btn, PageHero, SectionHeading, StarDoodle } from '../../components/site/kit';
import { useLocalizedSite } from '../../hooks/useLocalizedSite';
import { useT } from '../../hooks/useT';
import { cn } from '../../lib/utils';

const STAGE_TONES = [
  { badge: 'bg-school-sky text-white', blob: 'bg-school-sky-soft' },
  { badge: 'bg-school-sun text-school-ink', blob: 'bg-school-sun-soft' },
  { badge: 'bg-school-leaf text-white', blob: 'bg-school-leaf-soft' },
];

const SUBJECT_TONES = [
  'bg-school-maroon-soft text-school-maroon',
  'bg-school-sky-soft text-school-sky',
  'bg-school-sun-soft text-[#8a5f05]',
  'bg-school-leaf-soft text-school-leaf',
];

const DAY = [
  { key: 'd1', Icon: Flag },
  { key: 'd2', Icon: BookOpenCheck },
  { key: 'd3', Icon: Utensils },
  { key: 'd4', Icon: Palette },
  { key: 'd5', Icon: Bus },
];

export function AcademicsPage() {
  const t = useT();
  const { data: site = DEFAULT_SITE_CONTENT } = useLocalizedSite();
  const h = site.home ?? DEFAULT_HOME_PAGE;

  return (
    <div>
      <PageHero eyebrow={t('academics.eyebrow')} title={t('academics.title')} intro={t('academics.intro')} tone="sky" />

      {/* Stages */}
      <section className="mx-auto max-w-6xl space-y-20 px-4 py-16 sm:px-6 lg:py-20">
        {h.programs.map((p, i) => {
          const tone = STAGE_TONES[i % STAGE_TONES.length];
          const flip = i % 2 === 1;
          return (
            <Reveal key={p.id}>
              <article className="grid items-center gap-10 lg:grid-cols-2">
                <div className={cn('relative', flip && 'lg:order-2')}>
                  <div aria-hidden className={cn('absolute -inset-4 rounded-[3rem]', tone.blob, flip ? '-rotate-2' : 'rotate-2')} />
                  <img
                    src={h.programImages[i]}
                    alt=""
                    loading="lazy"
                    className="relative aspect-[4/3] w-full rounded-[2.5rem] object-cover shadow-lg"
                  />
                </div>
                <div>
                  <span className={cn('font-display inline-block rounded-full px-4 py-1.5 text-base font-semibold', tone.badge)}>{p.label}</span>
                  <h2 className="font-display mt-4 text-3xl font-semibold text-school-ink sm:text-4xl">{p.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-stone-600">{p.body}</p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </section>

      {/* Subjects */}
      <section>
        <div className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
            <SectionHeading align="center" eyebrow={t('academics.eyebrow')} tone="maroon" title={t('academics.subjectsTitle')} />
            <ul className="mt-10 flex flex-wrap justify-center gap-3">
              {Array.from({ length: 10 }, (_, i) => (
                <li
                  key={i}
                  className={cn('font-display rounded-full px-5 py-2.5 text-lg font-medium', SUBJECT_TONES[i % SUBJECT_TONES.length])}
                >
                  {t(`academics.sub${i + 1}`)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* A day at school */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <SectionHeading align="center" eyebrow={t('nav.academics')} tone="sun" title={t('academics.dayTitle')} />
        <ol className="relative mt-12 space-y-6 before:absolute before:bottom-4 before:left-7 before:top-4 before:w-1 before:rounded-full before:bg-school-sun/40">
          {DAY.map(({ key, Icon }, i) => (
            <li key={key} className="relative">
              <Reveal delayMs={i * 60} className="flex gap-5">
                <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-school-sun text-school-ink ring-8 ring-school-paper">
                  <Icon size={24} />
                </span>
                <div className="flex-1 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-stone-200/70">
                  <h3 className="font-display text-xl font-semibold text-school-ink">{t(`academics.${key}t`)}</h3>
                  <p className="mt-1 text-base leading-relaxed text-stone-600">{t(`academics.${key}b`)}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* Reports + CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="relative grid items-center gap-8 overflow-hidden rounded-[2.5rem] bg-school-maroon px-8 py-12 text-white sm:px-12 lg:grid-cols-[1.4fr_1fr]">
          <StarDoodle className="doodle-float absolute right-10 top-8 h-10 w-10 text-school-sun" />
          <div>
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-school-sun">
              <Sun size={28} />
            </span>
            <h2 className="font-display mt-5 text-3xl font-semibold">{t('academics.reportTitle')}</h2>
            <p className="mt-3 text-lg leading-relaxed text-white/80">{t('academics.reportBody')}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link to="/admissions" className={btn.sun}>
              {t('site.applyNow')}
              <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className={btn.light}>
              {t('nav.contact')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
