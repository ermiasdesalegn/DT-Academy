import { useMemo, useState } from 'react';
import { SCHOOL_EVENT_KINDS, type ISchoolEvent, type SchoolEventKind } from '@dt-academy/types';
import { CalendarX2, Info, Phone, Send, CalendarPlus } from 'lucide-react';
import { btn, PageHero } from '../../components/site/kit';
import { EventRow, telHref } from '../../components/site/extras';
import { useLocalizedSite } from '../../hooks/useLocalizedSite';
import { useLocale, useT } from '../../hooks/useT';
import { dateTileParts } from '../../i18n/format';
import { EVENT_KIND_STYLE, isoToDate, isUpcoming } from '../../lib/schoolCalendar';
import { cn } from '../../lib/utils';

type Filter = 'all' | SchoolEventKind;

/** Group events under month headings, keeping their date order. */
function byMonth(events: ISchoolEvent[], label: (e: ISchoolEvent) => string) {
  const groups: { label: string; events: ISchoolEvent[] }[] = [];
  for (const event of events) {
    const name = label(event);
    const last = groups[groups.length - 1];
    if (last && last.label === name) last.events.push(event);
    else groups.push({ label: name, events: [event] });
  }
  return groups;
}

export function CalendarPage() {
  const t = useT();
  const locale = useLocale();
  const { data: site } = useLocalizedSite();
  const [filter, setFilter] = useState<Filter>('all');
  const [showPast, setShowPast] = useState(false);
  const events = site.home.events;

  // Only offer filters for kinds that still have dates coming up.
  const kinds = useMemo(
    () => SCHOOL_EVENT_KINDS.filter((k) => events.some((e) => e.kind === k && isUpcoming(e))),
    [events]
  );
  const visible = events.filter((e) => filter === 'all' || e.kind === filter);
  const upcoming = visible.filter((e) => isUpcoming(e));
  const past = visible.filter((e) => !isUpcoming(e)).reverse();
  const monthLabel = (e: ISchoolEvent) => dateTileParts(locale, isoToDate(e.date)).monthYear;
  const telegram = site.home.telegramUrl;

  return (
    <div>
      <PageHero eyebrow={t('calendar.eyebrow')} title={t('calendar.title')} intro={t('calendar.intro')} tone="leaf" />

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_320px]">
        <div>
          {kinds.length > 1 ? (
            <div className="flex flex-wrap gap-2" role="group" aria-label={t('calendar.eyebrow')}>
              {(['all', ...kinds] as Filter[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={filter === k}
                  onClick={() => setFilter(k)}
                  className={cn(
                    'rounded-full px-4 py-2 text-sm font-extrabold transition-colors',
                    filter === k
                      ? 'bg-school-ink text-white'
                      : k === 'all'
                        ? 'bg-white text-school-ink ring-1 ring-school-ink/10 hover:bg-stone-50'
                        : cn(EVENT_KIND_STYLE[k].chip, 'hover:brightness-95')
                  )}
                >
                  {k === 'all' ? t('calendar.all') : t(EVENT_KIND_STYLE[k].labelKey)}
                </button>
              ))}
            </div>
          ) : null}

          {upcoming.length ? (
            <div className="mt-8 space-y-10">
              {byMonth(upcoming, monthLabel).map((group) => (
                <div key={group.label}>
                  <h2 className="font-display text-2xl font-semibold text-school-ink">{group.label}</h2>
                  <ul className="mt-4 space-y-3">
                    {group.events.map((e) => (
                      <li key={`${e.date}-${e.title}`}>
                        <EventRow event={e} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-8 flex flex-col items-center rounded-[2rem] bg-white px-6 py-14 text-center shadow-sm ring-1 ring-school-ink/5">
              <CalendarX2 size={40} className="text-school-leaf" />
              <p className="mt-4 max-w-sm text-lg text-stone-600">{t('calendar.empty')}</p>
            </div>
          )}

          {past.length ? (
            <div className="mt-12">
              <button type="button" onClick={() => setShowPast((v) => !v)} className={btn.ghost} aria-expanded={showPast}>
                {showPast ? t('calendar.hidePast') : `${t('calendar.showPast')} (${past.length})`}
              </button>
              {showPast ? (
                <div className="mt-6">
                  <h2 className="font-display text-xl font-semibold text-school-ink/70">{t('calendar.past')}</h2>
                  <ul className="mt-4 space-y-3">
                    {past.map((e) => (
                      <li key={`${e.date}-${e.title}`}>
                        <EventRow event={e} compact past />
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>

        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <p className="flex gap-3 rounded-3xl bg-school-sky-soft p-5 text-sm font-semibold leading-relaxed text-school-ink/80">
            <Info size={18} className="mt-0.5 shrink-0 text-school-sky" />
            {t('calendar.calendarNote')}
          </p>
          <SubscribeCard />
          {telegram ? (
            <div className="rounded-[2rem] bg-[#229ED9] p-6 text-white">
              <Send size={28} />
              <h2 className="font-display mt-3 text-xl font-semibold">{t('calendar.telegramTitle')}</h2>
              <p className="mt-2 text-white/90">{t('calendar.telegramBody')}</p>
              <a href={telegram} target="_blank" rel="noreferrer" className={cn(btn.light, 'mt-5 w-full text-[#1b7fb0]')}>
                {t('site.telegramJoin')}
              </a>
            </div>
          ) : null}
          <div className="rounded-[2rem] bg-school-maroon p-6 text-white">
            <h2 className="font-display text-xl font-semibold">{t('calendar.questionTitle')}</h2>
            <p className="mt-2 text-white/85">{t('calendar.questionBody')}</p>
            <a href={telHref(site.phone)} className={cn(btn.sun, 'mt-5 w-full')}>
              <Phone size={18} />
              {site.phone}
            </a>
          </div>
        </aside>
      </section>
    </div>
  );
}

/** Lets parents put the school calendar on their phone; new dates then appear by themselves. */
function SubscribeCard() {
  const t = useT();
  const feed = typeof window === 'undefined' ? '/calendar.ics' : `${window.location.origin}/calendar.ics`;
  const webcal = feed.replace(/^https?:/, 'webcal:');
  const google = `https://calendar.google.com/calendar/render?cid=${encodeURIComponent(webcal)}`;
  return (
    <div className="rounded-[2rem] bg-white p-6 ring-1 ring-school-ink/10">
      <CalendarPlus size={28} className="text-school-leaf" />
      <h2 className="font-display mt-3 text-xl font-semibold text-school-ink">{t('calendar.subscribeTitle')}</h2>
      <p className="mt-2 text-sm text-school-ink/75">{t('calendar.subscribeBody')}</p>
      <a href={google} target="_blank" rel="noreferrer" className={cn(btn.sun, 'mt-5 w-full')}>
        {t('calendar.subscribeGoogle')}
      </a>
      <a href={webcal} className={cn(btn.light, 'mt-3 w-full ring-1 ring-school-ink/10')}>
        {t('calendar.subscribeApple')}
      </a>
      <a href="/calendar.ics" download className="mt-3 block text-center text-sm font-semibold text-school-ink/70 underline">
        {t('calendar.subscribeFile')}
      </a>
    </div>
  );
}
