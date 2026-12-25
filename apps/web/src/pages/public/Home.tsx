import { DEFAULT_HOME_PAGE, DEFAULT_SITE_CONTENT, parseStatCount } from '@dt-academy/types';
import {
  ArrowRight,
  Award,
  Building2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  MapPin,
  MessageCircle,
  Phone,
  School,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../../components/layouts/Reveal';
import { CountUp } from '../../components/motion/CountUp';
import { useLocalizedSite } from '../../hooks/useLocalizedSite';
import { useFormat } from '../../hooks/useFormat';
import { useT } from '../../hooks/useT';

const STAT_ICONS = [Users, GraduationCap, School, MapPin];
const CARD_ICONS = [Building2, Award, Users, MessageCircle];

const eyebrow = 'text-sm font-bold uppercase tracking-[0.14em] text-school-red';
const sectionTitle = 'font-display mt-2 text-3xl font-extrabold leading-tight text-school-ink sm:text-4xl';
const primaryButton =
  'inline-flex items-center gap-2 rounded-full bg-school-red px-7 py-3 text-base font-bold text-white shadow-md shadow-school-red/20 transition-colors hover:bg-school-red-dark';

function StatTitle({ value }: { value: string }) {
  const parsed = parseStatCount(value);
  if (!parsed) return <>{value}</>;
  return <CountUp to={parsed.n} suffix={parsed.suffix} />;
}

export function HomePage() {
  const t = useT();
  const { hours } = useFormat();
  const [program, setProgram] = useState(0);
  const [quote, setQuote] = useState(0);
  const { data: site = DEFAULT_SITE_CONTENT } = useLocalizedSite();
  const h = site.home ?? DEFAULT_HOME_PAGE;
  const programs = h.programs;
  const quotesList = h.quotes;
  const stage = programs[Math.min(program, programs.length - 1)];
  const currentQuote = quotesList[Math.min(quote, quotesList.length - 1)];
  const faces = h.faceImages;

  return (
    <div className="bg-school-cream text-stone-800">
      {/* Hero */}
      <section className="px-3 pt-3 sm:px-4">
        <div className="mx-auto grid min-h-[480px] max-w-7xl overflow-hidden rounded-[2rem] bg-school-sand ring-1 ring-school-ink/10 lg:min-h-[540px] lg:grid-cols-[minmax(22rem,0.9fr)_minmax(0,1.3fr)]">
          <div className="flex flex-col justify-center px-6 py-10 sm:px-10">
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-school-red shadow-sm">
              <GraduationCap size={16} />
              {site.heroTagline}
            </p>
            <h1 className="font-display mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight text-school-ink sm:text-6xl">
              {site.heroTitle}
            </h1>
            <p className="font-display mt-4 max-w-lg border-l-4 border-school-red pl-4 text-2xl font-bold leading-snug text-school-red sm:text-3xl">
              {t('common.motto')}
            </p>
            <p className="mt-5 text-lg font-semibold text-stone-700">
              {h.heroLine} · {site.city}, {site.country}
            </p>
            <p className="mt-2 max-w-md text-base leading-relaxed text-stone-600">{site.heroBlurb}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className={primaryButton}>
                {h.enquireLabel}
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border-2 border-school-ink/15 bg-white px-7 py-3 text-base font-bold text-school-ink transition-colors hover:border-school-ink/30"
              >
                {h.aboutLabel}
                <ArrowRight size={18} />
              </Link>
            </div>
            <div className="mt-9 flex items-center gap-3">
              <div className="flex">
                {faces.map((src, i) => (
                  <img
                    key={`${src}-${i}`}
                    src={src}
                    alt=""
                    loading="lazy"
                    className="-ml-2 h-10 w-10 rounded-full object-cover ring-2 ring-white first:ml-0"
                  />
                ))}
                <span className="relative -ml-2 flex h-10 w-10 items-center justify-center rounded-full bg-school-ink text-[11px] font-bold text-white ring-2 ring-white">
                  {h.trustBadge}
                </span>
              </div>
              <p className="text-sm font-medium text-stone-600">{h.trustLine}</p>
            </div>
          </div>
          <div className="relative min-h-[280px] lg:min-h-full">
            <img
              src={h.heroImage}
              alt={`${site.schoolName} students`}
              width={1024}
              height={682}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-[38%_22%]"
            />
          </div>
        </div>

        {/* Quick facts */}
        <div className="relative z-10 mx-auto -mt-8 grid max-w-6xl grid-cols-2 overflow-hidden rounded-3xl bg-white shadow-lg shadow-school-ink/10 ring-1 ring-stone-200 sm:mx-6 sm:grid-cols-4 lg:mx-auto">
          {h.stats.map((item, i) => {
            const Icon = STAT_ICONS[i] ?? Users;
            return (
              <div
                key={`${item.label}-${i}`}
                className="flex items-center gap-3 border-stone-200 px-5 py-6 max-sm:odd:border-r max-sm:[&:nth-child(-n+2)]:border-b sm:[&:not(:first-child)]:border-l"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-school-red-soft text-school-red">
                  <Icon className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="font-display text-2xl font-extrabold text-school-ink">
                    <StatTitle value={item.value} />
                  </p>
                  <p className="text-sm text-stone-600">{item.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Highlight cards */}
      <section className="mx-auto grid max-w-6xl gap-5 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {h.cards.map((card, i) => {
          const Icon = CARD_ICONS[i] ?? Building2;
          return (
            <Reveal key={card.title} delayMs={i * 80} className="h-full">
              <article className="card-lift flex h-full flex-col rounded-3xl border border-stone-200 bg-white p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-school-red-soft text-school-red">
                  <Icon className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <h2 className="font-display mt-5 text-xl font-bold text-school-ink">{card.title}</h2>
                <p className="mt-2 flex-1 text-base leading-relaxed text-stone-600">{card.body}</p>
                <Link to={card.to} className="mt-5 inline-flex items-center gap-1 text-base font-bold text-school-red hover:text-school-red-dark">
                  {card.link}
                  <ArrowRight size={16} />
                </Link>
              </article>
            </Reveal>
          );
        })}
      </section>

      {/* Contact strip */}
      <section className="px-4 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-3xl bg-school-ink px-6 py-7 sm:px-8 lg:flex-row lg:items-center">
          <div className="flex items-start gap-3">
            <Phone className="mt-0.5 h-5 w-5 text-school-red-light" />
            <div>
              <p className="text-base font-bold text-white">{h.contactPrompt}</p>
              <a href={`tel:${site.phone.replace(/\s+/g, '')}`} className="text-base text-white/80 hover:text-white">
                {site.phone}
              </a>
              <span className="text-base text-white/80"> · {hours(site.hours)}</span>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 text-school-red-light" />
            <p className="text-base text-white/80">{site.addressLine}</p>
          </div>
          <a href={h.directionsUrl} target="_blank" rel="noreferrer" className={primaryButton}>
            {h.directionsLabel}
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* Welcome */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <p className={eyebrow}>{h.welcomeEyebrow}</p>
          <h2 className={sectionTitle}>
            {h.welcomeTitle} <span className="text-school-red">{site.schoolName}</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-stone-600">{site.welcomeBody}</p>
        </Reveal>
        <Reveal delayMs={120}>
          <img
            src={h.welcomeImage}
            alt={`${site.schoolName} student`}
            loading="lazy"
            className="h-[400px] w-full rounded-[2rem] object-cover object-top shadow-lg shadow-school-ink/10"
          />
        </Reveal>
      </section>

      {/* Programmes */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className={eyebrow}>{h.programEyebrow}</p>
            <h2 className={sectionTitle}>{h.programTitle}</h2>
          </div>
          <div className="hidden gap-2 sm:flex">
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-stone-300 bg-white text-school-ink hover:border-school-ink/40"
              onClick={() => setProgram((i) => (i + programs.length - 1) % programs.length)}
              aria-label={t('common.previousProgram')}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-stone-300 bg-white text-school-ink hover:border-school-ink/40"
              onClick={() => setProgram((i) => (i + 1) % programs.length)}
              aria-label={t('common.nextProgram')}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {programs.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setProgram(i)}
              aria-pressed={i === program}
              className={`rounded-full px-5 py-2 text-base font-bold transition-colors ${
                i === program ? 'bg-school-red text-white' : 'bg-white text-stone-600 ring-1 ring-stone-200 hover:text-school-ink'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-2">
          <div key={program} className="fade-swap grid grid-cols-2 gap-3">
            <img
              src={h.programImages[0]}
              alt=""
              loading="lazy"
              className="col-span-2 h-56 w-full rounded-3xl object-cover"
            />
            <img src={h.programImages[1]} alt="" loading="lazy" className="h-36 w-full rounded-3xl object-cover" />
            <img src={h.programImages[2]} alt="" loading="lazy" className="h-36 w-full rounded-3xl object-cover" />
          </div>
          <div key={`copy-${program}`} className="fade-swap">
            <h3 className="font-display text-3xl font-extrabold text-school-ink">{stage.title}</h3>
            <p className="mt-4 text-lg leading-relaxed text-stone-600">{stage.body}</p>
            <Link to="/academics" className={`mt-8 ${primaryButton}`}>
              {t('common.readMore')}
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
        <div>
          <p className={eyebrow}>{h.whyEyebrow}</p>
          <div className="mt-8 space-y-6">
            {h.why.map((item, i) => (
              <Reveal key={item.title} delayMs={i * 80}>
                <article className="rounded-3xl bg-white p-6 ring-1 ring-stone-200">
                  <h3 className="font-display text-xl font-bold text-school-ink">{item.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-stone-600">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delayMs={120}>
          <img src={h.growImage} alt="" loading="lazy" className="mx-auto w-full max-w-md rounded-[2rem] bg-white ring-1 ring-stone-200" />
        </Reveal>
      </section>

      {/* Parent quotes */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="rounded-[2rem] bg-white p-8 ring-1 ring-stone-200 sm:p-12">
          <p className={eyebrow}>{h.quotesEyebrow}</p>
          <h2 className={sectionTitle}>{h.quotesTitle}</h2>
          <div key={quote} className="fade-swap max-w-3xl">
            <p className="font-display mt-6 text-7xl leading-none text-school-red/70">“</p>
            <p className="-mt-4 text-xl leading-relaxed text-stone-700 sm:text-2xl">{currentQuote.text}</p>
            <div className="mt-8 flex items-center gap-4">
              <img src={h.quoteImage} alt="" loading="lazy" className="h-14 w-14 rounded-full object-cover ring-2 ring-white shadow-md" />
              <div>
                <p className="text-base font-bold text-school-ink">{currentQuote.name}</p>
                <p className="text-sm font-semibold text-school-red">{currentQuote.role}</p>
              </div>
            </div>
          </div>
          {quotesList.length > 1 ? (
            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-stone-300 text-school-ink hover:border-school-ink/40"
                onClick={() => setQuote((q) => (q + quotesList.length - 1) % quotesList.length)}
                aria-label={t('common.previous')}
              >
                <ChevronLeft size={18} />
              </button>
              {quotesList.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`h-2.5 rounded-full transition-all ${i === quote ? 'w-6 bg-school-red' : 'w-2.5 bg-stone-300'}`}
                  onClick={() => setQuote(i)}
                  aria-label={t('common.quoteN', { n: i + 1 })}
                />
              ))}
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-stone-300 text-school-ink hover:border-school-ink/40"
                onClick={() => setQuote((q) => (q + 1) % quotesList.length)}
                aria-label={t('common.next')}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          ) : null}
        </div>
      </section>

      {/* Enrol call-to-action */}
      <section className="px-4 pb-16 sm:px-6">
        <div className="mx-auto max-w-6xl rounded-[2rem] bg-school-ink px-6 pb-16 pt-12 text-center text-white">
          <div className="mb-8 flex items-center justify-center">
            {h.yearbookImages.map((src, i) => (
              <img
                key={`${src}-${i}`}
                src={src}
                alt=""
                loading="lazy"
                className="-ml-3 h-20 w-16 rounded-2xl object-cover ring-4 ring-school-ink first:ml-0 sm:h-28 sm:w-20"
              />
            ))}
          </div>
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-school-red-light">{h.ctaEyebrow}</p>
          <h2 className="font-display mt-3 text-3xl font-extrabold sm:text-4xl">{h.ctaTitle}</h2>
          <Link to="/admissions" className={`mt-8 ${primaryButton}`}>
            {h.ctaButton}
            <ArrowRight size={18} />
          </Link>
          <p className="mt-4 text-sm text-white/60">{h.ctaNote}</p>
        </div>
      </section>
    </div>
  );
}
