import { DEFAULT_SITE_CONTENT } from '@dt-academy/types';
import { ChevronDown, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { btn, PageHero } from '../../components/site/kit';
import { useLocalizedSite } from '../../hooks/useLocalizedSite';
import { useFormat } from '../../hooks/useFormat';
import { useT } from '../../hooks/useT';

const QUESTIONS = [1, 2, 3, 4, 5, 6, 7, 8];

export function FaqPage() {
  const t = useT();
  const { hours } = useFormat();
  const { data: site = DEFAULT_SITE_CONTENT } = useLocalizedSite();

  return (
    <div>
      <PageHero eyebrow={t('faq.eyebrow')} title={t('faq.title')} intro={t('faq.intro')} tone="sky" />
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="space-y-4">
          {QUESTIONS.map((n) => (
            <details key={n} className="group rounded-3xl bg-white shadow-sm ring-1 ring-stone-200/70 open:ring-2 open:ring-school-sky/40">
              <summary className="font-display flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-xl font-semibold text-school-ink [&::-webkit-details-marker]:hidden">
                {t(`faq.q${n}`)}
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-school-sky-soft text-school-sky transition-transform group-open:rotate-180">
                  <ChevronDown size={20} />
                </span>
              </summary>
              <p className="px-6 pb-6 text-lg leading-relaxed text-stone-600">{t(`faq.a${n}`, { hours: hours(site.hours) })}</p>
            </details>
          ))}
        </div>
        <div className="mt-12 rounded-[2rem] bg-school-sun-soft p-8 text-center">
          <h2 className="font-display text-2xl font-semibold text-school-ink">{t('faq.stillTitle')}</h2>
          <p className="mt-2 text-lg text-stone-600">{t('faq.stillBody')}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={`tel:${site.phone.replace(/[^\d+]/g, '')}`} className={btn.primary}>
              <Phone size={18} />
              {site.phone}
            </a>
            <Link to="/contact" className={btn.ghost}>
              {t('nav.contact')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
