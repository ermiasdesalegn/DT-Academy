import type { ISchoolEvent } from '@dt-academy/types';

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

/** Today's date as YYYY-MM-DD in the visitor's own time zone. */
export function todayIso(now = new Date()): string {
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/** Parse YYYY-MM-DD as a local calendar date (no time-zone shift). */
export function isoToDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y ?? 1970, (m ?? 1) - 1, d ?? 1);
}

export function eventEnd(event: ISchoolEvent): string {
  return event.endDate || event.date;
}

/** Whole days from today to the given date (0 = today, negative = past). */
export function daysFromToday(iso: string, now = new Date()): number {
  const a = isoToDate(todayIso(now));
  const b = isoToDate(iso);
  return Math.round((b.getTime() - a.getTime()) / 86_400_000);
}

/** True while the event has not finished yet (it is today, later, or still running). */
export function isUpcoming(event: ISchoolEvent, now = new Date()): boolean {
  return eventEnd(event) >= todayIso(now);
}

export function upcomingEvents(events: ISchoolEvent[], limit?: number, now = new Date()): ISchoolEvent[] {
  const list = events.filter((e) => isUpcoming(e, now)).sort((a, b) => a.date.localeCompare(b.date));
  return typeof limit === 'number' ? list.slice(0, limit) : list;
}

/** Colour and label key for each kind of date. */
export const EVENT_KIND_STYLE: Record<ISchoolEvent['kind'], { chip: string; tile: string; labelKey: string }> = {
  term: { chip: 'bg-school-sky-soft text-school-sky', tile: 'bg-school-sky text-white', labelKey: 'calendar.kind_term' },
  holiday: { chip: 'bg-school-leaf-soft text-school-leaf', tile: 'bg-school-leaf text-white', labelKey: 'calendar.kind_holiday' },
  exam: { chip: 'bg-school-maroon-soft text-school-maroon', tile: 'bg-school-maroon text-white', labelKey: 'calendar.kind_exam' },
  meeting: { chip: 'bg-school-sun-soft text-[#8a5a00]', tile: 'bg-school-sun text-school-ink', labelKey: 'calendar.kind_meeting' },
  event: { chip: 'bg-violet-100 text-violet-700', tile: 'bg-violet-500 text-white', labelKey: 'calendar.kind_event' },
};

/** A link a visitor can open: an internal path stays in the app, anything else opens in a new tab. */
export function isInternalLink(href: string): boolean {
  return href.startsWith('/') && !href.startsWith('//');
}
