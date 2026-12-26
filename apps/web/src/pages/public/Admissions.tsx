import { useState, type FormEvent } from 'react';
import axios from 'axios';
import { DEFAULT_SITE_CONTENT } from '@dt-academy/types';
import { CheckCircle2, FileText, Phone, PartyPopper, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { btn, field, fieldLabel, PageHero, SectionHeading } from '../../components/site/kit';
import { useLocalizedSite } from '../../hooks/useLocalizedSite';
import { useT } from '../../hooks/useT';
import { submitJoinRequest } from '../../hooks/useJoinRequests';
import { gradeLabel } from '../../lib/labels';
import { cn } from '../../lib/utils';

const GRADES = [0, 1, 2, 3, 4, 5, 6, 7, 8];

const STEPS = [
  { n: 1, Icon: Send, tone: 'bg-school-sky text-white' },
  { n: 2, Icon: Phone, tone: 'bg-school-sun text-school-ink' },
  { n: 3, Icon: FileText, tone: 'bg-school-leaf text-white' },
  { n: 4, Icon: PartyPopper, tone: 'bg-school-maroon text-white' },
];

export function AdmissionsPage() {
  const t = useT();
  const { data: site = DEFAULT_SITE_CONTENT } = useLocalizedSite();
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [gradeLevel, setGradeLevel] = useState(1);
  const [section, setSection] = useState('');
  const [note, setNote] = useState('');

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await submitJoinRequest({
        studentName: studentName.trim(),
        parentName: parentName.trim(),
        parentPhone: parentPhone.trim(),
        ...(parentEmail.trim() ? { parentEmail: parentEmail.trim() } : {}),
        gradeLevel,
        ...(section.trim() ? { section: section.trim() } : {}),
        note: note.trim(),
      });
      setSent(true);
    } catch (err) {
      if (
        axios.isAxiosError(err) &&
        err.response?.data &&
        typeof err.response.data === 'object' &&
        'message' in err.response.data
      ) {
        setError(String((err.response.data as { message: string }).message));
      } else if (axios.isAxiosError(err) && !err.response) {
        setError(t('admissions.errNetwork'));
      } else {
        setError(t('admissions.errSend'));
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <PageHero
        eyebrow={t('admissions.eyebrow')}
        title={t('admissions.title')}
        intro={t('admissions.intro')}
        tone="leaf"
        image={site.home?.yearbookImages?.[4]}
      >
        <a href="#apply" className={cn(btn.sun, 'mt-8')}>
          {t('admissions.formTitle')}
        </a>
      </PageHero>

      {/* Steps */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ n, Icon, tone }) => (
            <li key={n} className="relative rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-stone-200/70">
              <span className="font-display absolute right-6 top-5 text-5xl font-semibold text-stone-100">{n}</span>
              <span className={cn('relative flex h-14 w-14 items-center justify-center rounded-2xl', tone)}>
                <Icon size={26} />
              </span>
              <h2 className="font-display relative mt-5 text-xl font-semibold text-school-ink">{t(`admissions.s${n}t`)}</h2>
              <p className="relative mt-2 text-base leading-relaxed text-stone-600">{t(`admissions.s${n}`)}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Form + requirements */}
      <section id="apply" className="mx-auto grid max-w-6xl scroll-mt-28 gap-8 px-4 pb-24 sm:px-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="rounded-[2.5rem] bg-white p-7 shadow-sm ring-1 ring-stone-200/70 sm:p-10">
          <SectionHeading eyebrow={t('admissions.eyebrow')} tone="leaf" title={t('admissions.formTitle')} intro={t('admissions.formHint')} />
          {sent ? (
            <div className="mt-8 flex gap-4 rounded-3xl bg-school-leaf-soft p-6 text-school-ink">
              <CheckCircle2 size={28} className="shrink-0 text-school-leaf" />
              <p className="text-lg font-semibold leading-relaxed">{t('admissions.thanks')}</p>
            </div>
          ) : (
            <form className="mt-8 space-y-5" onSubmit={onSubmit}>
              <label className={fieldLabel}>
                {t('admissions.studentName')}
                <input required minLength={2} value={studentName} onChange={(e) => setStudentName(e.target.value)} className={field} />
              </label>
              <label className={fieldLabel}>
                {t('admissions.parentName')}
                <input required minLength={2} value={parentName} onChange={(e) => setParentName(e.target.value)} className={field} />
              </label>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className={fieldLabel}>
                  {t('admissions.parentPhone')}
                  <input
                    required
                    minLength={9}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={parentPhone}
                    onChange={(e) => setParentPhone(e.target.value)}
                    className={field}
                  />
                </label>
                <label className={fieldLabel}>
                  {t('admissions.parentEmail')}
                  <input type="email" autoComplete="email" value={parentEmail} onChange={(e) => setParentEmail(e.target.value)} className={field} />
                </label>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className={fieldLabel}>
                  {t('admissions.grade')}
                  <select value={gradeLevel} onChange={(e) => setGradeLevel(Number(e.target.value))} className={field}>
                    {GRADES.map((g) => (
                      <option key={g} value={g}>
                        {gradeLabel(g)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={fieldLabel}>
                  {t('admissions.section')}
                  <input
                    value={section}
                    onChange={(e) => setSection(e.target.value.toUpperCase())}
                    placeholder="A"
                    maxLength={4}
                    className={field}
                  />
                </label>
              </div>
              <label className={fieldLabel}>
                {t('admissions.note')}
                <textarea required minLength={4} rows={4} value={note} onChange={(e) => setNote(e.target.value)} className={field} />
              </label>
              {error ? <p className="rounded-2xl bg-school-maroon-soft px-4 py-3 text-sm font-semibold text-school-maroon">{error}</p> : null}
              <button type="submit" disabled={busy} className={cn(btn.primary, 'w-full sm:w-auto')}>
                <Send size={18} />
                {busy ? t('admissions.sending') : t('admissions.submit')}
              </button>
            </form>
          )}
        </div>

        <aside className="space-y-6">
          <div className="rounded-[2rem] bg-school-sun-soft p-8">
            <h2 className="font-display text-2xl font-semibold text-school-ink">{t('admissions.reqTitle')}</h2>
            <ul className="mt-5 space-y-3">
              {[1, 2, 3, 4].map((n) => (
                <li key={n} className="flex gap-3 text-base font-semibold text-school-ink">
                  <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-school-leaf" />
                  {t(`admissions.req${n}`)}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-stone-600">{t('admissions.reqBody')}</p>
          </div>
          <div className="rounded-[2rem] bg-school-maroon p-8 text-white">
            <h2 className="font-display text-2xl font-semibold">{t('admissions.orContact')}</h2>
            <a href={`tel:${site.phone.replace(/[^\d+]/g, '')}`} className="font-display mt-4 block text-3xl font-semibold text-school-sun hover:underline">
              {site.phone}
            </a>
            <Link to="/contact" className={cn(btn.light, 'mt-6')}>
              {t('admissions.cta')}
            </Link>
          </div>
        </aside>
      </section>
    </div>
  );
}
