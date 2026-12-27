import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Megaphone, PartyPopper, Phone, Send, TriangleAlert, X } from 'lucide-react';
import type { ISchoolEvent } from '@dt-academy/types';
import { useLocalizedSite } from '../../hooks/useLocalizedSite';
import { useLocale, useT } from '../../hooks/useT';
import { dateTileParts } from '../../i18n/format';
import { daysFromToday, EVENT_KIND_STYLE, isInternalLink, isoToDate } from '../../lib/schoolCalendar';
import { cn } from '../../lib/utils';

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

/* ------------------------------------------------------------------ */
/* Announcement bar                                                    */
/* ------------------------------------------------------------------ */

const TONES = {
  info: { bar: 'bg-school-sky text-white', icon: Megaphone, link: 'bg-white text-school-sky' },
  urgent: { bar: 'bg-school-sun text-school-ink', icon: TriangleAlert, link: 'bg-school-ink text-white' },
  celebrate: { bar: 'bg-school-leaf text-white', icon: PartyPopper, link: 'bg-white text-school-leaf' },
} as const;

const HIDDEN_KEY = 'dt-announcement-hidden';

/** Strip at the very top of every public page. Staff switch it on in the website editor. */
export function AnnouncementBar() {
  const t = useT();
  const locale = useLocale();
  const { data: site } = useLocalizedSite();
  const a = site.home.announcement;
  const text = (locale === 'am' ? a.textAm || a.text : a.text).trim();
  // Hiding lasts for this visit only, and a new message shows again.
  const id = `${a.text}|${a.textAm}|${a.link}`;
  const [hiddenId, setHiddenId] = useState(() => {
    try {
      return sessionStorage.getItem(HIDDEN_KEY);
    } catch {
      return null;
    }
  });

  if (!a.on || !text || hiddenId === id) return null;

  const tone = TONES[a.tone] ?? TONES.info;
  const Icon = tone.icon;
  const linkClass = cn(
    'inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold transition-transform hover:scale-105',
    tone.link
  );

  function hide() {
    try {
      sessionStorage.setItem(HIDDEN_KEY, id);
    } catch {
      /* private mode: hide for this page view only */
    }
    setHiddenId(id);
  }

  return (
    <div className={tone.bar} role="region" aria-label={t('site.learnMore')}>
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5 sm:px-6">
        <Icon size={18} className="shrink-0" aria-hidden />
        <p className="min-w-0 flex-1 text-sm font-bold leading-snug">{text}</p>
        {a.link ? (
          isInternalLink(a.link) ? (
            <Link to={a.link} className={linkClass}>
              {t('site.learnMore')}
              <ArrowRight size={14} />
            </Link>
          ) : (
            <a href={a.link} target="_blank" rel="noreferrer" className={linkClass}>
              {t('site.learnMore')}
              <ArrowRight size={14} />
            </a>
          )
        ) : null}
        <button
          type="button"
          onClick={hide}
          className="-mr-1 shrink-0 rounded-full p-1.5 opacity-80 hover:bg-black/10 hover:opacity-100"
          aria-label={t('site.hideAnnouncement')}
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Floating call / Telegram buttons                                    */
/* ------------------------------------------------------------------ */

/** Bottom-right buttons: Telegram (when the school has set a link) and, on phones, tap-to-call. */
export function FloatingContact() {
  const t = useT();
  const { data: site } = useLocalizedSite();
  const telegram = site.home.telegramUrl;

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-30 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {telegram ? (
        <a
          href={telegram}
          target="_blank"
          rel="noreferrer"
          aria-label={t('site.telegramJoin')}
          title={t('site.telegramJoin')}
          className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#229ED9] text-white shadow-[0_10px_25px_-8px_rgb(34_158_217/0.8)] ring-4 ring-white transition-transform hover:scale-105"
        >
          <Send size={24} className="-ml-0.5 mt-0.5" />
        </a>
      ) : null}
      <a
        href={telHref(site.phone)}
        aria-label={`${t('site.callUs')} · ${site.phone}`}
        className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-school-maroon text-white shadow-[0_10px_25px_-8px_rgb(122_31_43/0.8)] ring-4 ring-white transition-transform hover:scale-105 md:hidden"
      >
        <Phone size={24} />
      </a>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Calendar rows                                                       */
/* ------------------------------------------------------------------ */

function useEventTitle() {
  const locale = useLocale();
  return (event: ISchoolEvent) => (locale === 'am' && event.titleAm ? event.titleAm : event.title);
}

/** "Today", "Tomorrow", "In 5 days" for the next two weeks; nothing after that. */
function useCountdown() {
  const t = useT();
  return (event: ISchoolEvent): string | null => {
    const start = daysFromToday(event.date);
    const end = daysFromToday(event.endDate || event.date);
    if (start <= 0 && end >= 0) return t('calendar.today');
    if (start === 1) return t('calendar.tomorrow');
    if (start > 1 && start <= 14) return t('calendar.inDays', { n: start });
    return null;
  };
}

export function EventRow({ event, compact = false, past = false }: { event: ISchoolEvent; compact?: boolean; past?: boolean }) {
  const t = useT();
  const locale = useLocale();
  const title = useEventTitle();
  const countdown = useCountdown();
  const style = EVENT_KIND_STYLE[event.kind] ?? EVENT_KIND_STYLE.event;
  const start = dateTileParts(locale, isoToDate(event.date));
  const end = event.endDate ? dateTileParts(locale, isoToDate(event.endDate)) : null;
  const soon = past ? null : countdown(event);

  return (
    <div
      className={cn(
        'flex items-center gap-4 rounded-3xl bg-white p-3 pr-5 shadow-sm ring-1 ring-school-ink/5',
        past && 'opacity-60'
      )}
    >
      <div
        className={cn(
          'flex shrink-0 flex-col items-center justify-center rounded-2xl text-center leading-none',
          compact ? 'h-16 w-16' : 'h-20 w-20',
          style.tile
        )}
      >
        <span className="text-[11px] font-extrabold uppercase tracking-wide opacity-90">{start.month}</span>
        <span className={cn('font-display font-semibold', compact ? 'mt-0.5 text-2xl' : 'mt-1 text-3xl')}>{start.day}</span>
        {!compact ? <span className="mt-1 text-[11px] font-bold opacity-85">{start.weekday}</span> : null}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-extrabold', style.chip)}>{t(style.labelKey)}</span>
          {soon ? (
            <span className="rounded-full bg-school-sun px-2.5 py-0.5 text-xs font-extrabold text-school-ink">{soon}</span>
          ) : null}
        </div>
        <p className={cn('font-display mt-1.5 font-semibold text-school-ink', compact ? 'text-base' : 'text-lg')}>
          {title(event)}
        </p>
        {end ? (
          <p className="mt-0.5 text-sm font-semibold text-school-ink/60">
            {start.weekday} {start.day} {start.month} – {end.weekday} {end.day} {end.month}
          </p>
        ) : null}
      </div>
    </div>
  );
}
