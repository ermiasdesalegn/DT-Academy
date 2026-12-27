import { createHash } from 'node:crypto';
import type { ISchoolEvent } from '@dt-academy/types';

const KIND_LABEL: Record<string, string> = {
  term: 'Term',
  holiday: 'Holiday',
  exam: 'Exams',
  meeting: 'Parents meeting',
  event: 'School event',
};

function escapeText(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
}

/** Fold lines longer than 75 octets, as the iCalendar format requires. */
function fold(line: string): string {
  const out: string[] = [];
  let current = '';
  let bytes = 0;
  for (const ch of line) {
    const size = Buffer.byteLength(ch, 'utf8');
    if (bytes + size > 75) {
      out.push(current);
      current = ' ' + ch;
      bytes = 1 + size;
    } else {
      current += ch;
      bytes += size;
    }
  }
  out.push(current);
  return out.join('\r\n');
}

function ymd(iso: string): string | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  return m ? `${m[1]}${m[2]}${m[3]}` : null;
}

function dayAfter(iso: string): string | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]) + 1));
  return `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, '0')}${String(d.getUTCDate()).padStart(2, '0')}`;
}

/** The school calendar as an .ics feed that phones and Google Calendar can subscribe to. */
export function schoolCalendarIcs(events: ISchoolEvent[], opts: { schoolName: string; origin: string }): string {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${escapeText(opts.schoolName)}//School calendar//EN`,
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeText(opts.schoolName)}`,
    'X-WR-TIMEZONE:Africa/Addis_Ababa',
    'REFRESH-INTERVAL;VALUE=DURATION:PT12H',
    'X-PUBLISHED-TTL:PT12H',
  ];
  for (const e of events) {
    const start = ymd(e.date);
    const end = dayAfter(e.endDate && e.endDate >= e.date ? e.endDate : e.date);
    if (!start || !end || !e.title.trim()) continue;
    const uid = createHash('sha1').update(`${e.date}|${e.kind}|${e.title}`).digest('hex').slice(0, 20);
    const description = [KIND_LABEL[e.kind] ?? 'School event', e.titleAm?.trim() || '', `${opts.origin}/calendar`]
      .filter(Boolean)
      .join('\n');
    lines.push(
      'BEGIN:VEVENT',
      `UID:${uid}@dt-academy`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${start}`,
      `DTEND;VALUE=DATE:${end}`,
      `SUMMARY:${escapeText(e.title.trim())}`,
      `DESCRIPTION:${escapeText(description)}`,
      'TRANSP:TRANSPARENT',
      'END:VEVENT'
    );
  }
  lines.push('END:VCALENDAR');
  return lines.map(fold).join('\r\n') + '\r\n';
}
