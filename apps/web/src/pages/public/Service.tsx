import { Bus, HeartHandshake, Laptop, Moon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { btn, PageHero } from '../../components/site/kit';
import { useT } from '../../hooks/useT';
import { cn } from '../../lib/utils';

const SERVICES = [
  { n: 1, Icon: Bus, tone: 'bg-school-sky text-white' },
  { n: 2, Icon: Moon, tone: 'bg-school-sun text-school-ink' },
  { n: 3, Icon: HeartHandshake, tone: 'bg-school-leaf text-white' },
  { n: 4, Icon: Laptop, tone: 'bg-school-maroon text-white' },
];

export function ServicePage() {
  const t = useT();

  return (
    <div>
      <PageHero eyebrow={t('service.eyebrow')} title={t('service.title')} intro={t('service.intro')} tone="leaf" />
      <section className="mx-auto grid max-w-5xl gap-6 px-4 py-14 sm:grid-cols-2 sm:px-6">
        {SERVICES.map(({ n, Icon, tone }) => (
          <article key={n} className="card-lift rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-stone-200/70">
            <span className={cn('flex h-14 w-14 items-center justify-center rounded-2xl', tone)}>
              <Icon size={26} />
            </span>
            <h2 className="font-display mt-5 text-2xl font-semibold text-school-ink">{t(`service.s${n}t`)}</h2>
            <p className="mt-2 text-lg leading-relaxed text-stone-600">{t(`service.s${n}b`)}</p>
          </article>
        ))}
      </section>
      <div className="mx-auto max-w-5xl px-4 pb-24 text-center sm:px-6">
        <Link to="/contact" className={btn.primary}>
          {t('nav.contact')}
        </Link>
      </div>
    </div>
  );
}
