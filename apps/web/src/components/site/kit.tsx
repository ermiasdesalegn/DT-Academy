import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

/* ------------------------------------------------------------------ */
/* Buttons & form fields                                               */
/* ------------------------------------------------------------------ */

const btnBase =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-base font-bold transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-4 disabled:pointer-events-none disabled:opacity-60';

export const btn = {
  primary: `${btnBase} bg-school-maroon text-white shadow-[0_6px_0_0_var(--color-school-maroon-dark)] hover:bg-school-maroon-dark focus-visible:ring-school-maroon/30`,
  sun: `${btnBase} bg-school-sun text-school-ink shadow-[0_6px_0_0_#c98d10] hover:bg-[#f7c04c] focus-visible:ring-school-sun/40`,
  ghost: `${btnBase} border-2 border-school-ink/15 bg-white text-school-ink hover:border-school-ink/35 focus-visible:ring-school-ink/15`,
  light: `${btnBase} bg-white text-school-maroon hover:bg-school-paper focus-visible:ring-white/40`,
};

export const field =
  'mt-1.5 w-full rounded-2xl border-2 border-stone-200 bg-white px-4 py-3 text-base text-school-ink outline-none transition-colors placeholder:text-stone-400 focus:border-school-sky focus:ring-4 focus:ring-school-sky/15';

export const fieldLabel = 'block text-sm font-bold text-school-ink';

/* ------------------------------------------------------------------ */
/* Logo                                                                */
/* ------------------------------------------------------------------ */

export function Crest({ className = 'h-11 w-11', light = false }: { className?: string; light?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path
        d="M24 3 42 9v14c0 11-7.6 19.4-18 22C13.6 42.4 6 34 6 23V9l18-6Z"
        fill={light ? '#fff' : 'var(--color-school-maroon)'}
      />
      <path
        d="M24 7.5 38 12v11c0 8.7-5.8 15.5-14 17.8C15.8 38.5 10 31.7 10 23V12l14-4.5Z"
        fill="none"
        stroke={light ? 'var(--color-school-maroon)' : 'var(--color-school-sun)'}
        strokeWidth="1.6"
      />
      <path
        d="m24 12.5 1.9 3.9 4.3.6-3.1 3 .7 4.3-3.8-2-3.8 2 .7-4.3-3.1-3 4.3-.6 1.9-3.9Z"
        fill="var(--color-school-sun)"
      />
      <text
        x="24"
        y="35.5"
        textAnchor="middle"
        fontFamily="Fredoka, Nunito, sans-serif"
        fontWeight="700"
        fontSize="10.5"
        fill={light ? 'var(--color-school-maroon)' : '#fff'}
      >
        DT
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Hand-drawn doodles (decorative only)                                */
/* ------------------------------------------------------------------ */

type DoodleProps = { className?: string };

export function StarDoodle({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden fill="currentColor">
      <path d="M20 2.5c1.2 6.8 3.4 11.3 6.5 13.4 3 2 7 2.9 11 3.6-4.3 1-8.2 2-11 4.3-2.9 2.3-4.9 6.6-6.5 13.7-1.3-6.9-3.4-11.3-6.4-13.5C10.7 21.8 7 20.9 2.5 20c4.4-.9 8.4-1.8 11.3-4 2.9-2.3 4.9-6.6 6.2-13.5Z" />
    </svg>
  );
}

export function SquiggleDoodle({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 120 24" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
      <path d="M4 14c10-10 18-10 26 0s18 10 26 0 18-10 26 0 18 10 26 0 8-6 8-6" />
    </svg>
  );
}

export function SunDoodle({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
      <circle cx="32" cy="32" r="12" fill="currentColor" stroke="none" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line key={deg} x1="32" y1="6" x2="32" y2="13" transform={`rotate(${deg} 32 32)`} />
      ))}
    </svg>
  );
}

export function CurlArrowDoodle({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 90 60" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 10c20-6 38 2 34 16-3 10-16 8-14-1 3-12 30-14 52 12" />
      <path d="m70 30 8 8-11 3" />
    </svg>
  );
}

export function DotsDoodle({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden fill="currentColor">
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => <circle key={`${r}-${c}`} cx={8 + c * 15} cy={8 + r * 15} r="3" />)
      )}
    </svg>
  );
}

export function UnderlineDoodle({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 200 14" preserveAspectRatio="none" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
      <path d="M3 9c40-6 90-8 194-3" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Section helpers                                                     */
/* ------------------------------------------------------------------ */

/** Soft wave edge between two sections. `fill` is the colour of the section it leads into. */
export function Wave({ fill, flip = false, className = '' }: { fill: string; flip?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={cn('block h-10 w-full sm:h-16', flip && 'rotate-180', className)}
      aria-hidden
    >
      <path
        d="M0 48c120-28 240-36 360-24s240 44 360 40 240-40 360-44 240 20 360 28v32H0Z"
        style={{ fill }}
      />
    </svg>
  );
}

export function Eyebrow({ children, tone = 'maroon' }: { children: ReactNode; tone?: 'maroon' | 'sky' | 'sun' | 'leaf' | 'light' }) {
  const tones = {
    maroon: 'bg-school-maroon-soft text-school-maroon',
    sky: 'bg-school-sky-soft text-school-sky',
    sun: 'bg-school-sun-soft text-[#9a6a06]',
    leaf: 'bg-school-leaf-soft text-school-leaf',
    light: 'bg-white/15 text-white',
  } as const;
  return (
    <p className={cn('inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-sm font-bold', tones[tone])}>
      <StarDoodle className="h-3.5 w-3.5" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  tone = 'maroon',
  light = false,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  align?: 'left' | 'center';
  tone?: 'maroon' | 'sky' | 'sun' | 'leaf' | 'light';
  light?: boolean;
}) {
  return (
    <div className={cn(align === 'center' && 'mx-auto max-w-2xl text-center')}>
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
      <h2
        className={cn(
          'font-display mt-4 text-3xl font-semibold leading-[1.1] tracking-tight sm:text-[2.6rem]',
          light ? 'text-white' : 'text-school-ink'
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p className={cn('mt-4 text-lg leading-relaxed', light ? 'text-white/80' : 'text-stone-600', align === 'center' && 'mx-auto')}>
          {intro}
        </p>
      ) : null}
    </div>
  );
}

const HERO_TONES = {
  maroon: { bg: 'bg-school-maroon', text: 'text-white', sub: 'text-white/80', doodle: 'text-school-sun', fill: 'var(--color-school-paper)' },
  sky: { bg: 'bg-school-sky', text: 'text-white', sub: 'text-white/85', doodle: 'text-school-sun', fill: 'var(--color-school-paper)' },
  sun: { bg: 'bg-school-sun', text: 'text-school-ink', sub: 'text-school-ink/75', doodle: 'text-white', fill: 'var(--color-school-paper)' },
  leaf: { bg: 'bg-school-leaf', text: 'text-white', sub: 'text-white/85', doodle: 'text-school-sun', fill: 'var(--color-school-paper)' },
} as const;

/** Colourful banner at the top of every inner page. */
export function PageHero({
  eyebrow,
  title,
  intro,
  tone = 'maroon',
  image,
  children,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  tone?: keyof typeof HERO_TONES;
  image?: string;
  children?: ReactNode;
}) {
  const c = HERO_TONES[tone];
  return (
    <section className={cn('relative overflow-hidden', c.bg)}>
      <StarDoodle className={cn('doodle-float absolute left-[6%] top-10 h-8 w-8 opacity-90', c.doodle)} />
      <SunDoodle className={cn('absolute -right-6 -top-6 h-32 w-32 opacity-25', c.doodle)} />
      <DotsDoodle className={cn('absolute bottom-16 right-[38%] hidden h-14 w-14 opacity-30 lg:block', c.text)} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-10 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.2fr_1fr]">
        <div className={cn(!image && 'lg:col-span-2 lg:max-w-3xl')}>
          <p className={cn('inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3.5 py-1 text-sm font-bold', c.text)}>
            <StarDoodle className="h-3.5 w-3.5" />
            {eyebrow}
          </p>
          <h1 className={cn('font-display mt-5 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl', c.text)}>{title}</h1>
          {intro ? <p className={cn('mt-5 max-w-2xl text-lg leading-relaxed sm:text-xl', c.sub)}>{intro}</p> : null}
          {children}
        </div>
        {image ? (
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-3 rotate-3 rounded-[2.5rem] bg-white/20" aria-hidden />
            <img
              src={image}
              alt=""
              className="relative aspect-[5/4] w-full -rotate-2 rounded-[2.5rem] object-cover shadow-2xl ring-8 ring-white"
            />
          </div>
        ) : null}
      </div>
      <Wave fill={c.fill} className="-mb-px" />
    </section>
  );
}
