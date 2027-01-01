import { DEFAULT_SITE_CONTENT } from '@dt-academy/types';
import { useSpamTrap } from '../../components/site/SpamTrap';
import { useState, type FormEvent } from 'react';
import axios from 'axios';
import { CheckCircle2, Clock, MapPin, Phone, Send } from 'lucide-react';
import { btn, field, fieldLabel, PageHero, SectionHeading } from '../../components/site/kit';
import { useLocalizedSite } from '../../hooks/useLocalizedSite';
import { useFormat } from '../../hooks/useFormat';
import { useT } from '../../hooks/useT';
import { api } from '../../services/api';
import { cn } from '../../lib/utils';

export function ContactPage() {
  const t = useT();
  const { hours } = useFormat();
  const spam = useSpamTrap();
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const { data: site = DEFAULT_SITE_CONTENT } = useLocalizedSite();
  const tel = `tel:${site.phone.replace(/[^\d+]/g, '')}`;
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(`${site.schoolName}, ${site.city}, ${site.country}`)}&z=14&output=embed`;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trap = spam.payload(e);
    setError('');
    setBusy(true);
    try {
      await api.post('/contact', {
        ...trap,
        name: name.trim(),
        phone: phone.trim(),
        message: message.trim(),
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

  const cards = [
    { Icon: Phone, title: t('contact.callT'), body: site.phone, href: tel, tone: 'bg-school-maroon text-white' },
    { Icon: MapPin, title: t('contact.visitT'), body: site.addressLine, href: site.home?.directionsUrl, tone: 'bg-school-sky text-white' },
    { Icon: Clock, title: t('contact.hoursT'), body: hours(site.hours), tone: 'bg-school-sun text-school-ink' },
  ];

  return (
    <div>
      <PageHero eyebrow={t('contact.eyebrow')} title={t('contact.title')} intro={t('contact.intro')} tone="sun" />

      <section className="mx-auto grid max-w-6xl gap-5 px-4 py-14 sm:px-6 md:grid-cols-3">
        {cards.map(({ Icon, title, body, href, tone }) => {
          const inner = (
            <>
              <span className={cn('flex h-14 w-14 items-center justify-center rounded-2xl', tone)}>
                <Icon size={26} />
              </span>
              <span className="mt-5 block text-sm font-bold uppercase tracking-wide text-stone-500">{title}</span>
              <span className="font-display mt-1 block text-xl font-semibold text-school-ink">{body}</span>
            </>
          );
          const cls = 'card-lift block h-full rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-stone-200/70';
          return href ? (
            <a key={title} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={cls}>
              {inner}
            </a>
          ) : (
            <div key={title} className={cls}>
              {inner}
            </div>
          );
        })}
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-24 sm:px-6 lg:grid-cols-2">
        <div className="rounded-[2.5rem] bg-white p-7 shadow-sm ring-1 ring-stone-200/70 sm:p-10">
          <SectionHeading eyebrow={t('contact.eyebrow')} tone="maroon" title={t('contact.formTitle')} />
          {sent ? (
            <div className="mt-8 flex gap-4 rounded-3xl bg-school-leaf-soft p-6">
              <CheckCircle2 size={28} className="shrink-0 text-school-leaf" />
              <p className="text-lg font-semibold leading-relaxed text-school-ink">{t('contact.thanks')}</p>
            </div>
          ) : (
            <form className="mt-8 space-y-5" onSubmit={onSubmit}>
              {spam.field}
              <div className="grid gap-5 sm:grid-cols-2">
                <label className={fieldLabel}>
                  {t('contact.name')}
                  <input required minLength={2} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={field} />
                </label>
                <label className={fieldLabel}>
                  {t('contact.phone')}
                  <input
                    required
                    minLength={6}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={field}
                  />
                </label>
              </div>
              <label className={fieldLabel}>
                {t('contact.email')}
                <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
              </label>
              <label className={fieldLabel}>
                {t('contact.message')}
                <textarea required minLength={8} rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className={field} />
              </label>
              {error ? <p className="rounded-2xl bg-school-maroon-soft px-4 py-3 text-sm font-semibold text-school-maroon">{error}</p> : null}
              <button type="submit" disabled={busy} className={cn(btn.primary, 'w-full sm:w-auto')}>
                <Send size={18} />
                {busy ? t('contact.sending') : t('common.send')}
              </button>
            </form>
          )}
        </div>
        <div className="min-h-[360px] overflow-hidden rounded-[2.5rem] bg-school-sky-soft shadow-sm ring-1 ring-stone-200/70">
          <iframe
            title={t('home.mapTitle')}
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full min-h-[360px] w-full border-0"
          />
        </div>
      </section>
    </div>
  );
}
