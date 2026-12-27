import { DEFAULT_HOME_PAGE, DEFAULT_SITE_CONTENT, parseStatCount } from '@dt-academy/types';
import {
  ArrowRight,
  CalendarDays,
  Award,
  BookOpen,
  Building2,
  Clock,
  GraduationCap,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  School,
  Smile,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../../components/layouts/Reveal';
import { CountUp } from '../../components/motion/CountUp';
import {
  btn,
  CurlArrowDoodle,
  DotsDoodle,
  Eyebrow,
  SectionHeading,
  SquiggleDoodle,
  StarDoodle,
  SunDoodle,
  UnderlineDoodle,
  Wave,
} from '../../components/site/kit';
import { EventRow, telHref } from '../../components/site/extras';
import { upcomingEvents } from '../../lib/schoolCalendar';
import { useLocalizedSite } from '../../hooks/useLocalizedSite';
import { useFormat } from '../../hooks/useFormat';
import { useT } from '../../hooks/useT';
import { cn } from '../../lib/utils';

const STAT_ICONS = [Smile, GraduationCap, School, MapPin];
const CARD_ICONS = [Building2, BookOpen, Award, MessageCircle];
const WHY_ICONS = [Heart, School, Users];

/** Colour sets used to give each grade / tile its own cheerful identity. */
const TONES = [
  { soft: 'bg-school-sky-soft', solid: 'bg-school-sky', text: 'text-school-sky', ring: 'ring-school-sky/25' },
  { soft: 'bg-school-sun-soft', solid: 'bg-school-sun', text: 'text-[#9a6a06]', ring: 'ring-school-sun/40' },
  { soft: 'bg-school-leaf-soft', solid: 'bg-school-leaf', text: 'text-school-leaf', ring: 'ring-school-leaf/25' },
  { soft: 'bg-school-maroon-soft', solid: 'bg-school-maroon', text: 'text-school-maroon', ring: 'ring-school-maroon/20' },
] as const;

function StatValue({ value }: { value: string }) {
  const parsed = parseStatCount(value);
  if (!parsed) return <>{value}</>;
  return <CountUp to={parsed.n} suffix={parsed.suffix} />;
}


export function HomePage() {
  const t = useT();
  const { hours, date } = useFormat();
  const { data: site = DEFAULT_SITE_CONTENT } = useLocalizedSite();
  const h = site.home ?? DEFAULT_HOME_PAGE;
  const news = (site.blog ?? []).slice(0, 3);
  const coming = upcomingEvents(h.events ?? [], 3);
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(`${site.schoolName}, ${site.city}, ${site.country}`)}&z=14&output=embed`;

  return (
    <div className="overflow-x-clip">
      {/* ============================== HERO ============================== */}
      <section className="relative">
        <DotsDoodle className="absolute left-4 top-24 hidden h-16 w-16 text-school-sky/25 xl:block" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-8 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:pb-24 lg:pt-12">
          <div className="relative z-10">
            <Eyebrow tone="maroon">{site.heroTagline}</Eyebrow>
            <h1 className="font-display mt-5 text-[3.4rem] font-semibold leading-[0.95] tracking-tight text-school-maroon sm:text-7xl lg:text-[5.5rem]">
              {site.heroTitle}
            </h1>
            <p className="font-display relative mt-4 inline-block text-2xl font-medium text-school-ink sm:text-3xl">
              {t('common.motto')}
              <UnderlineDoodle className="absolute -bottom-2 left-0 h-3 w-full text-school-sun" />
            </p>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-stone-600 sm:text-xl">{site.heroBlurb}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/admissions" className={btn.primary}>
                {h.enquireLabel}
                <ArrowRight size={18} />
              </Link>
              <Link to="/about" className={btn.ghost}>
                {h.aboutLabel}
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-4">
              <div className="flex">
                {h.faceImages.map((src, i) => (
                  <img
                    key={`${src}-${i}`}
                    src={src}
                    alt=""
                    className="-ml-3 h-12 w-12 rounded-full object-cover ring-4 ring-school-paper first:ml-0"
                  />
                ))}
                <span className="font-display -ml-3 flex h-12 w-12 items-center justify-center rounded-full bg-school-sun text-sm font-semibold text-school-ink ring-4 ring-school-paper">
                  {h.trustBadge}
                </span>
              </div>
              <p className="max-w-[14rem] text-sm font-semibold leading-snug text-stone-600">{h.trustLine}</p>
            </div>
          </div>

          {/* Photo composition */}
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div
              aria-hidden
              className="absolute -right-6 -top-6 h-[88%] w-[88%] rounded-[46%_54%_42%_58%/52%_44%_56%_48%] bg-school-sun"
            />
            <div
              aria-hidden
              className="absolute -bottom-6 -left-6 h-40 w-40 rounded-full bg-school-sky-soft sm:h-56 sm:w-56"
            />
            <img
              src={h.heroImage}
              alt={`${site.schoolName} students`}
              width={1024}
              height={682}
              fetchPriority="high"
              decoding="async"
              className="relative aspect-[4/3.6] w-full rounded-[44%_56%_48%_52%/56%_46%_54%_44%] object-cover object-[38%_22%] shadow-[0_30px_60px_-30px_rgb(122_31_43/0.55)]"
            />
            <StarDoodle className="doodle-float absolute -left-2 top-4 h-10 w-10 text-school-maroon sm:-left-6" />
            <SunDoodle className="absolute -top-10 right-10 h-16 w-16 text-school-maroon/80" />

            <div className="absolute -left-2 bottom-6 flex items-center gap-3 rounded-3xl bg-white px-4 py-3 shadow-xl ring-1 ring-stone-100 sm:-left-10 sm:bottom-10">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-school-leaf-soft text-school-leaf">
                <Smile size={22} />
              </span>
              <span>
                <span className="font-display block text-2xl font-semibold leading-none text-school-ink">
                  <StatValue value={h.stats[0].value} />
                </span>
                <span className="text-sm font-semibold text-stone-500">{h.stats[0].label}</span>
              </span>
            </div>
            <div className="absolute -right-1 top-8 rotate-3 rounded-2xl bg-school-maroon px-4 py-2.5 text-white shadow-xl sm:-right-4">
              <span className="font-display text-lg font-semibold">{h.heroLine}</span>
            </div>
            <CurlArrowDoodle className="absolute -bottom-12 right-8 hidden h-14 w-20 rotate-[160deg] text-school-maroon/60 sm:block" />
          </div>
        </div>
      </section>

      {/* ============================== STATS ============================== */}
      <section aria-label={site.schoolName}>
        <Wave fill="var(--color-school-maroon)" className="-mb-px" />
        <div className="relative bg-school-maroon">
          <StarDoodle className="absolute left-[8%] top-6 h-6 w-6 text-school-sun/70" />
          <StarDoodle className="absolute bottom-6 right-[10%] h-5 w-5 text-school-sun/70" />
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4">
            {h.stats.map((item, i) => {
              const Icon = STAT_ICONS[i] ?? Users;
              return (
                <div key={`${item.label}-${i}`} className="flex items-center gap-4 text-white">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/12 text-school-sun ring-1 ring-white/20">
                    <Icon size={26} strokeWidth={1.9} />
                  </span>
                  <span>
                    <span className={cn('font-display block font-semibold leading-tight', item.value.length > 8 ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl')}>
                      <StatValue value={item.value} />
                    </span>
                    <span className="text-sm font-semibold text-white/75">{item.label}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        <Wave fill="var(--color-school-maroon)" flip className="-mt-px" />
      </section>

      {/* ============================== WELCOME ============================== */}
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative mx-auto max-w-md">
            <img
              src={h.welcomeImage}
              alt={`${site.schoolName} student`}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-[2.5rem] object-cover object-top shadow-xl"
            />
            <figure className="absolute -bottom-10 -right-4 w-40 rotate-6 rounded-2xl bg-white p-2 pb-3 shadow-xl sm:-right-12 sm:w-48">
              <img src={h.programImages[1]} alt="" loading="lazy" className="aspect-square w-full rounded-xl object-cover" />
              <figcaption className="font-display mt-2 text-center text-sm font-medium text-school-maroon">{site.city}</figcaption>
            </figure>
            <SquiggleDoodle className="absolute -left-8 -top-6 h-6 w-28 text-school-sky" />
          </div>
        </Reveal>
        <Reveal delayMs={100} className="order-1 lg:order-2">
          <SectionHeading
            eyebrow={h.welcomeEyebrow}
            tone="sky"
            title={
              <>
                {h.welcomeTitle} <span className="marker text-school-maroon">{site.schoolName}</span>
              </>
            }
          />
          <p className="mt-6 text-lg leading-relaxed text-stone-600">{site.welcomeBody}</p>
          <Link to="/about" className={cn(btn.ghost, 'mt-8')}>
            {t('about.storyTitle')}
            <ArrowRight size={18} />
          </Link>
        </Reveal>
      </section>

      {/* ============================== GRADES ============================== */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:pb-28">
        <SectionHeading align="center" eyebrow={h.programEyebrow} tone="leaf" title={h.programTitle} intro={t('home.gradesIntro')} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {h.programs.map((p, i) => {
            const tone = TONES[i % TONES.length];
            return (
              <Reveal key={p.id} delayMs={i * 90} className="h-full">
                <article className={cn('group flex h-full flex-col overflow-hidden rounded-[2rem] bg-white ring-2', tone.ring)}>
                  <div className={cn('relative p-3 pb-0', tone.soft)}>
                    <img
                      src={h.programImages[i]}
                      alt=""
                      loading="lazy"
                      className="aspect-[4/3] w-full rounded-t-[1.6rem] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className={cn('font-display absolute left-6 top-6 rounded-full px-4 py-1.5 text-base font-semibold text-white shadow-md', tone.solid, i === 1 && 'text-school-ink')}>
                      {p.label}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-display text-2xl font-semibold text-school-ink">{p.title}</h3>
                    <p className="mt-3 flex-1 text-base leading-relaxed text-stone-600">{p.body}</p>
                    <Link to="/academics" className={cn('mt-6 inline-flex items-center gap-1.5 text-base font-bold', tone.text)}>
                      {t('home.exploreAcademics')}
                      <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ============================== WHY US ============================== */}
      <section>
        <Wave fill="var(--color-school-sky-soft)" className="-mb-px" />
        <div className="bg-school-sky-soft">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:py-20">
            <div>
              <SectionHeading eyebrow={h.whyEyebrow} tone="sky" title={t('home.whyTitle')} />
              <div className="mt-10 space-y-5">
                {h.why.map((item, i) => {
                  const Icon = WHY_ICONS[i] ?? Heart;
                  const tone = TONES[(i + 3) % TONES.length];
                  return (
                    <Reveal key={item.title} delayMs={i * 90}>
                      <article className="flex gap-5 rounded-3xl bg-white p-6 shadow-sm">
                        <span className={cn('flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white', tone.solid, i === 1 && 'text-school-ink')}>
                          <Icon size={26} />
                        </span>
                        <div>
                          <h3 className="font-display text-xl font-semibold text-school-ink">{item.title}</h3>
                          <p className="mt-1.5 text-base leading-relaxed text-stone-600">{item.body}</p>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
            <Reveal delayMs={120} className="relative">
              <div className="relative mx-auto max-w-md rounded-[2.5rem] bg-white p-6 shadow-xl">
                <img src={h.growImage} alt="" loading="lazy" className="w-full" />
                <StarDoodle className="doodle-float absolute -right-4 -top-4 h-12 w-12 text-school-sun" />
              </div>
              <DotsDoodle className="absolute -bottom-6 -left-2 h-16 w-16 text-school-sky/40" />
            </Reveal>
          </div>
        </div>
        <Wave fill="var(--color-school-sky-soft)" flip className="-mt-px" />
      </section>

      {/* ============================== QUICK LINKS ============================== */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading align="center" eyebrow={t('home.quickEyebrow')} tone="sun" title={t('home.quickTitle')} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {h.cards.map((card, i) => {
            const Icon = CARD_ICONS[i] ?? Building2;
            const tone = TONES[i % TONES.length];
            return (
              <Reveal key={card.title} delayMs={i * 70} className="h-full">
                <Link
                  to={card.to}
                  className="card-lift group flex h-full flex-col rounded-[2rem] border-2 border-stone-200/80 bg-white p-7 hover:border-transparent"
                >
                  <span className={cn('flex h-14 w-14 items-center justify-center rounded-2xl', tone.soft, tone.text)}>
                    <Icon size={26} />
                  </span>
                  <h3 className="font-display mt-5 text-xl font-semibold text-school-ink">{card.title}</h3>
                  <p className="mt-2 flex-1 text-base leading-relaxed text-stone-600">{card.body}</p>
                  <span className={cn('mt-5 inline-flex items-center gap-1.5 text-base font-bold', tone.text)}>
                    {card.link}
                    <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ============================== COMING UP ============================== */}
      {coming.length > 0 ? (
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-school-leaf-soft p-6 sm:p-10">
            <StarDoodle className="doodle-float absolute right-8 top-6 h-7 w-7 text-school-sun" />
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading eyebrow={t('home.comingEyebrow')} tone="leaf" title={t('home.comingTitle')} />
              <Link to="/calendar" className={btn.ghost}>
                <CalendarDays size={18} />
                {t('home.seeCalendar')}
              </Link>
            </div>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {coming.map((event, i) => (
                <li key={`${event.date}-${event.title}`}>
                  <Reveal delayMs={i * 80}>
                    <EventRow event={event} compact />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* ============================== NEWS ============================== */}
      {news.length > 0 ? (
        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow={t('home.newsEyebrow')} tone="maroon" title={t('home.newsTitle')} />
            <Link to="/blog" className={btn.ghost}>
              {t('home.allNews')}
              <ArrowRight size={18} />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {news.map((post, i) => (
              <Reveal key={post.slug} delayMs={i * 80} className="h-full">
                <Link to={`/blog/${post.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-stone-200/70">
                  <div className="overflow-hidden">
                    <img
                      src={post.image}
                      alt=""
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="rounded-full bg-school-maroon-soft px-3 py-0.5 font-bold text-school-maroon">
                        {t(`blog.${post.category}`)}
                      </span>
                      <span className="text-stone-500">{date(post.date)}</span>
                    </div>
                    <h3 className="font-display mt-4 text-xl font-semibold leading-snug text-school-ink group-hover:text-school-maroon">
                      {post.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 flex-1 text-base leading-relaxed text-stone-600">{post.excerpt}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      {/* ============================== GALLERY ============================== */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <SectionHeading align="center" eyebrow={t('home.galleryEyebrow')} tone="leaf" title={t('home.galleryTitle')} />
        <div className="mt-12 grid auto-rows-[150px] grid-cols-2 gap-4 sm:auto-rows-[190px] md:grid-cols-4">
          {h.yearbookImages.map((src, i) => (
            <Reveal
              key={`${src}-${i}`}
              delayMs={i * 60}
              className={cn(i === 0 && 'row-span-2 md:col-span-2')}
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                className={cn(
                  'h-full w-full rounded-[1.75rem] object-cover shadow-md transition-transform duration-300 hover:scale-[1.02]',
                  i % 2 === 0 ? 'hover:-rotate-1' : 'hover:rotate-1'
                )}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============================== QUOTES ============================== */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <SectionHeading align="center" eyebrow={h.quotesEyebrow} tone="sky" title={h.quotesTitle} />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {h.quotes.map((q, i) => (
            <Reveal key={q.name} delayMs={i * 100}>
              <figure className="relative h-full rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-stone-200/70">
                <span className="font-display absolute -top-5 left-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-school-sun text-4xl leading-none text-school-ink">
                  “
                </span>
                <blockquote className="mt-4 text-lg leading-relaxed text-stone-700">{q.text}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <img
                    src={h.faceImages[i] ?? h.quoteImage}
                    alt=""
                    loading="lazy"
                    className="h-12 w-12 rounded-full object-cover ring-4 ring-school-sky-soft"
                  />
                  <span>
                    <span className="block font-bold text-school-ink">{q.name}</span>
                    <span className="text-sm font-semibold text-school-sky">{q.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============================== JOIN / STEPS ============================== */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-school-maroon px-6 py-14 sm:px-12">
          <SunDoodle className="absolute -right-10 -top-10 h-48 w-48 text-school-sun opacity-20" />
          <StarDoodle className="doodle-float absolute bottom-10 left-8 h-8 w-8 text-school-sun" />
          <div className="relative grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-center">
            <div>
              <SectionHeading light tone="light" eyebrow={h.ctaEyebrow} title={h.ctaTitle} />
              <p className="mt-4 text-lg text-white/80">{t('home.stepsTitle')}</p>
              <Link to="/admissions" className={cn(btn.sun, 'mt-8')}>
                {h.ctaButton}
                <ArrowRight size={18} />
              </Link>
              <p className="mt-4 text-sm text-white/65">{h.ctaNote}</p>
            </div>
            <ol className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {[1, 2, 3].map((n) => (
                <li key={n} className="flex gap-4 rounded-3xl bg-white/10 p-5 ring-1 ring-white/15">
                  <span className="font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-school-sun text-xl font-semibold text-school-ink">
                    {n}
                  </span>
                  <span>
                    <span className="font-display block text-lg font-semibold text-white">{t(`home.step${n}t`)}</span>
                    <span className="mt-1 block text-base leading-relaxed text-white/75">{t(`home.step${n}b`)}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ============================== VISIT ============================== */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-stone-200/70">
            <SectionHeading eyebrow={t('home.visitEyebrow')} tone="sun" title={t('home.visitTitle')} />
            <p className="mt-4 text-base leading-relaxed text-stone-600">{t('home.visitBody')}</p>
            <ul className="mt-7 space-y-4 text-base">
              <li className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-school-maroon-soft text-school-maroon">
                  <MapPin size={20} />
                </span>
                <span className="pt-2 font-semibold text-school-ink">{site.addressLine}</span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-school-sky-soft text-school-sky">
                  <Clock size={20} />
                </span>
                <span className="pt-2 font-semibold text-school-ink">{hours(site.hours)}</span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-school-leaf-soft text-school-leaf">
                  <Phone size={20} />
                </span>
                <a href={telHref(site.phone)} className="pt-2 font-semibold text-school-ink hover:text-school-maroon">
                  {site.phone}
                </a>
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={telHref(site.phone)} className={btn.primary}>
                <Phone size={18} />
                {t('home.callNow')}
              </a>
              <a href={h.directionsUrl} target="_blank" rel="noreferrer" className={btn.ghost}>
                {h.directionsLabel}
              </a>
            </div>
          </div>
          <div className="min-h-[320px] overflow-hidden rounded-[2rem] bg-school-sky-soft shadow-sm ring-1 ring-stone-200/70">
            <iframe
              title={t('home.mapTitle')}
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[320px] w-full border-0"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
