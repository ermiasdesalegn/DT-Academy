import { useState, type FormEvent } from 'react';
import { useSpamTrap } from '../../components/site/SpamTrap';
import axios from 'axios';
import type { IAlumniStory } from '@dt-academy/types';
import { BookOpen, CheckCircle2, Megaphone, PenLine, Quote, Send } from 'lucide-react';
import { btn, field, fieldLabel, PageHero, SectionHeading } from '../../components/site/kit';
import { GuessWho } from '../../components/site/GuessWho';
import { useLocalizedSite } from '../../hooks/useLocalizedSite';
import { useLocale, useT } from '../../hooks/useT';
import { translate } from '../../i18n/translate';
import { api } from '../../services/api';
import { cn } from '../../lib/utils';

const INTERESTS = ['i_story', 'i_visit', 'i_help', 'i_classmates'] as const;
type Interest = (typeof INTERESTS)[number];

/** Long stories show their opening lines first, with a button to read the rest. */
const SHORT_STORY = 260;

const CARD_TONES = ['bg-school-maroon-soft text-school-maroon', 'bg-school-sky-soft text-school-sky', 'bg-school-leaf-soft text-school-leaf', 'bg-school-sun-soft text-[#9a6a06]'];

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join('');
}

function StoryCard({ story, index }: { story: IAlumniStory; index: number }) {
  const t = useT();
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const am = locale === 'am';
  const text = (am && story.storyAm) || story.story;
  const now = (am && story.nowAm) || story.now;
  const long = text.length > SHORT_STORY;
  const shown = long && !open ? `${text.slice(0, SHORT_STORY).replace(/\s+\S*$/, '')}…` : text;

  return (
    <article className="flex h-full flex-col rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-school-ink/5">
      <div className="flex items-center gap-4">
        {story.photo ? (
          <img src={story.photo} alt="" loading="lazy" className="h-16 w-16 shrink-0 rounded-full object-cover ring-4 ring-school-paper" />
        ) : (
          <span
            aria-hidden
            className={cn('font-display flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-xl font-semibold', CARD_TONES[index % CARD_TONES.length])}
          >
            {initials(story.name)}
          </span>
        )}
        <div className="min-w-0">
          <h3 className="font-display text-xl font-semibold leading-tight text-school-ink">{story.name}</h3>
          {now ? <p className="mt-0.5 font-semibold text-stone-600">{now}</p> : null}
          {story.classOf ? <p className="mt-0.5 text-sm font-bold text-school-maroon">{t('alumni.classOf', { year: story.classOf })}</p> : null}
        </div>
      </div>
      {text ? (
        <div className="mt-5 flex flex-1 flex-col">
          <Quote size={22} className="text-school-sun" aria-hidden />
          <p className="mt-2 whitespace-pre-line leading-relaxed text-stone-700">{shown}</p>
          {long ? (
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className="mt-3 self-start text-sm font-extrabold text-school-maroon underline-offset-4 hover:underline"
            >
              {open ? t('alumni.readLess') : t('alumni.readMore')}
            </button>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

function ReconnectForm() {
  const t = useT();
  const spam = useSpamTrap();
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [leftYear, setLeftYear] = useState('');
  const [now, setNow] = useState('');
  const [interests, setInterests] = useState<Interest[]>([]);
  const [message, setMessage] = useState('');
  const [photoConsent, setPhotoConsent] = useState(false);

  function toggle(i: Interest) {
    setInterests((list) => (list.includes(i) ? list.filter((x) => x !== i) : [...list, i]));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trap = spam.payload(e);
    setError('');
    setBusy(true);
    // The office inbox gets the details in English, whatever language the visitor used.
    const en = (key: string) => translate('en', key);
    const details = [
      `Year left DT Academy: ${leftYear.trim()}`,
      now.trim() ? `Does now: ${now.trim()}` : '',
      interests.length ? `Would like to: ${interests.map((i) => en(`alumni.${i}`)).join(', ')}` : '',
      photoConsent
        ? 'Photo permission: YES, they agree their childhood photo and story may be shared for "Guess who?" on the website and the school group'
        : 'Photo permission: not given. Do not post their photos.',
    ].filter(Boolean);
    try {
      await api.post('/contact', {
        ...trap,
        topic: 'alumni',
        name: name.trim(),
        phone: phone.trim(),
        message: [...details, '', message.trim()].join('\n'),
        ...(email.trim() ? { email: email.trim() } : {}),
      });
      setSent(true);
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.data && typeof err.response.data === 'object' && 'message' in err.response.data) {
        setError(String((err.response.data as { message: string }).message));
      } else if (axios.isAxiosError(err) && !err.response) {
        setError(t('contact.errNetwork'));
      } else {
        setError(t('contact.errSend'));
      }
    } finally {
      setBusy(false);
    }
  }

  if (sent) {
    return (
      <div className="mt-8 flex gap-4 rounded-3xl bg-school-leaf-soft p-6">
        <CheckCircle2 size={28} className="shrink-0 text-school-leaf" />
        <p className="text-lg font-semibold leading-relaxed text-school-ink">{t('alumni.thanks')}</p>
      </div>
    );
  }

  return (
    <form className="mt-8 space-y-5" onSubmit={onSubmit}>
      {spam.field}
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={fieldLabel}>
          {t('alumni.name')}
          <input required minLength={2} maxLength={120} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={field} />
        </label>
        <label className={fieldLabel}>
          {t('alumni.phone')}
          <input
            required
            minLength={6}
            maxLength={40}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={field}
          />
        </label>
        <label className={fieldLabel}>
          {t('alumni.leftYear')}
          <input
            required
            maxLength={40}
            placeholder={t('alumni.leftYearHint')}
            value={leftYear}
            onChange={(e) => setLeftYear(e.target.value)}
            className={field}
          />
        </label>
        <label className={fieldLabel}>
          {t('alumni.email')}
          <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
        </label>
      </div>
      <label className={fieldLabel}>
        {t('alumni.now')}
        <input maxLength={160} value={now} onChange={(e) => setNow(e.target.value)} className={field} />
      </label>
      <fieldset>
        <legend className={fieldLabel}>{t('alumni.interest')}</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {INTERESTS.map((i) => {
            const on = interests.includes(i);
            return (
              <label
                key={i}
                className={cn(
                  'flex cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-3 font-semibold transition-colors',
                  on ? 'border-school-sky bg-school-sky-soft text-school-ink' : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                )}
              >
                <input type="checkbox" checked={on} onChange={() => toggle(i)} className="h-5 w-5 accent-[var(--color-school-sky)]" />
                {t(`alumni.${i}`)}
              </label>
            );
          })}
        </div>
      </fieldset>
      <label className={fieldLabel}>
        {t('alumni.message')}
        <textarea
          required
          minLength={8}
          maxLength={3500}
          rows={5}
          placeholder={t('alumni.messageHint')}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={field}
        />
      </label>
      <label
        className={cn(
          'flex cursor-pointer gap-3 rounded-2xl border-2 p-4 transition-colors',
          photoConsent ? 'border-school-sun bg-school-sun-soft' : 'border-stone-200 bg-white hover:border-stone-300'
        )}
      >
        <input
          type="checkbox"
          checked={photoConsent}
          onChange={(e) => setPhotoConsent(e.target.checked)}
          className="mt-1 h-5 w-5 shrink-0 accent-[var(--color-school-maroon)]"
        />
        <span>
          <span className="block font-bold text-school-ink">{t('alumni.photoConsent')}</span>
          <span className="mt-1 block text-sm leading-relaxed text-stone-600">{t('alumni.photoConsentNote')}</span>
        </span>
      </label>
      {error ? <p className="rounded-2xl bg-school-maroon-soft px-4 py-3 text-sm font-semibold text-school-maroon">{error}</p> : null}
      <button type="submit" disabled={busy} className={cn(btn.primary, 'w-full sm:w-auto')}>
        <Send size={18} />
        {busy ? t('alumni.sending') : t('alumni.send')}
      </button>
    </form>
  );
}

export function AlumniPage() {
  const t = useT();
  const locale = useLocale();
  const { data: site } = useLocalizedSite();
  const { alumni } = site.home;
  const intro = (locale === 'am' ? alumni.introAm : alumni.intro) || t('alumni.intro');

  const ways = [
    { Icon: PenLine, title: t('alumni.way1T'), body: t('alumni.way1B'), tone: 'bg-school-maroon text-white' },
    { Icon: Megaphone, title: t('alumni.way2T'), body: t('alumni.way2B'), tone: 'bg-school-sky text-white' },
    { Icon: BookOpen, title: t('alumni.way3T'), body: t('alumni.way3B'), tone: 'bg-school-sun text-school-ink' },
  ];

  return (
    <div>
      <PageHero eyebrow={t('alumni.eyebrow')} title={t('alumni.title')} intro={intro} tone="maroon">
        <a href="#reconnect" className={cn(btn.sun, 'mt-8')}>
          <Send size={18} />
          {t('alumni.formTitle')}
        </a>
      </PageHero>

      <GuessWho alumni={alumni} telegramUrl={site.home.telegramUrl} phone={site.phone} />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeading eyebrow={t('alumni.storiesEyebrow')} title={t('alumni.storiesTitle')} tone="sky" />
        {alumni.stories.length ? (
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {alumni.stories.map((story, i) => (
              <li key={`${story.name}-${i}`}>
                <StoryCard story={story} index={i} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-10 flex flex-col items-center rounded-[2rem] bg-white px-6 py-14 text-center shadow-sm ring-1 ring-school-ink/5">
            <PenLine size={40} className="text-school-sky" />
            <h3 className="font-display mt-4 text-2xl font-semibold text-school-ink">{t('alumni.noStoriesTitle')}</h3>
            <p className="mt-2 max-w-md text-lg text-stone-600">{t('alumni.noStoriesBody')}</p>
          </div>
        )}
      </section>

      <section className="bg-school-sky-soft py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading eyebrow={t('alumni.waysEyebrow')} title={t('alumni.waysTitle')} tone="sky" align="center" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {ways.map(({ Icon, title, body, tone }) => (
              <div key={title} className="rounded-[2rem] bg-white p-6 shadow-sm">
                <span className={cn('flex h-12 w-12 items-center justify-center rounded-2xl', tone)}>
                  <Icon size={22} />
                </span>
                <h3 className="font-display mt-4 text-xl font-semibold text-school-ink">{title}</h3>
                <p className="mt-2 leading-relaxed text-stone-600">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reconnect" className="mx-auto max-w-3xl scroll-mt-28 px-4 py-16 sm:px-6">
        <div className="rounded-[2.5rem] bg-white p-7 shadow-sm ring-1 ring-stone-200/70 sm:p-10">
          <SectionHeading eyebrow={t('alumni.eyebrow')} title={t('alumni.formTitle')} intro={t('alumni.formIntro')} tone="maroon" />
          <ReconnectForm />
        </div>
      </section>
    </div>
  );
}
