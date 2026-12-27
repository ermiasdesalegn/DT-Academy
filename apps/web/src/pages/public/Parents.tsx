import { Link } from 'react-router-dom';
import { listLines, type ISupplyList } from '@dt-academy/types';
import { Backpack, Check, FileText, HelpCircle, Info, Phone, Printer, ScrollText, Shirt, type LucideIcon } from 'lucide-react';
import { btn, PageHero } from '../../components/site/kit';
import { telHref } from '../../components/site/extras';
import { useLocalizedSite } from '../../hooks/useLocalizedSite';
import { useFormat } from '../../hooks/useFormat';
import { useLocale, useT } from '../../hooks/useT';
import { isInternalLink } from '../../lib/schoolCalendar';
import { cn } from '../../lib/utils';

const SUPPLY_TONES = [
  { head: 'bg-school-sun text-school-ink', tick: 'bg-school-sun-soft text-[#9a6a06]' },
  { head: 'bg-school-sky text-white', tick: 'bg-school-sky-soft text-school-sky' },
  { head: 'bg-school-leaf text-white', tick: 'bg-school-leaf-soft text-school-leaf' },
  { head: 'bg-school-maroon text-white', tick: 'bg-school-maroon-soft text-school-maroon' },
];

function SectionTitle({ id, Icon, title, intro, tone }: { id: string; Icon: LucideIcon; title: string; intro: string; tone: string }) {
  return (
    <div id={id} className="scroll-mt-28">
      <div className="flex items-center gap-3">
        <span className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl', tone)}>
          <Icon size={22} />
        </span>
        <h2 className="font-display text-3xl font-semibold text-school-ink">{title}</h2>
      </div>
      <p className="mt-2 text-lg text-stone-600">{intro}</p>
    </div>
  );
}

function EmptyNote() {
  const t = useT();
  return <p className="mt-6 rounded-3xl bg-white p-6 text-stone-600 shadow-sm ring-1 ring-school-ink/5">{t('parents.empty')}</p>;
}

function TickList({ items, tick }: { items: string[]; tick: string }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li key={`${i}-${item}`} className="flex gap-3 leading-snug text-stone-700">
          <span className={cn('mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full', tick)}>
            <Check size={13} strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ParentsPage() {
  const t = useT();
  const locale = useLocale();
  const { date } = useFormat();
  const { data: site } = useLocalizedSite();
  const info = site.home.parentInfo;
  const am = locale === 'am';
  const pick = (en: string, amText: string) => (am && amText.trim() ? amText : en);

  const supplies = info.supplies
    .map((s: ISupplyList) => ({ grade: pick(s.grade, s.gradeAm), items: listLines(pick(s.items, s.itemsAm)) }))
    .filter((s) => s.items.length);
  const uniform = listLines(pick(info.uniform, info.uniformAm));
  const rules = listLines(pick(info.rules, info.rulesAm));
  const downloads = info.downloads;

  const jump = [
    { id: 'supplies', label: t('parents.supplies') },
    { id: 'uniform', label: t('parents.uniform') },
    { id: 'rules', label: t('parents.rules') },
    ...(downloads.length ? [{ id: 'downloads', label: t('parents.downloads') }] : []),
  ];

  return (
    <div>
      <PageHero eyebrow={t('parents.eyebrow')} title={t('parents.title')} intro={t('parents.intro')} tone="sky">
        <button type="button" onClick={() => window.print()} className={cn(btn.light, 'mt-8 text-school-sky print:hidden')}>
          <Printer size={18} />
          {t('parents.print')}
        </button>
      </PageHero>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_300px]">
        <div className="min-w-0 space-y-16">
          <nav aria-label={t('parents.jump')} className="flex flex-wrap gap-2 print:hidden">
            {jump.map((j) => (
              <a
                key={j.id}
                href={`#${j.id}`}
                className="rounded-full bg-white px-4 py-2 text-sm font-extrabold text-school-ink ring-1 ring-school-ink/10 hover:bg-stone-50"
              >
                {j.label}
              </a>
            ))}
          </nav>

          <div>
            <SectionTitle id="supplies" Icon={Backpack} title={t('parents.supplies')} intro={t('parents.suppliesIntro')} tone="bg-school-sun text-school-ink" />
            {supplies.length ? (
              <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {supplies.map((s, i) => {
                  const tone = SUPPLY_TONES[i % SUPPLY_TONES.length]!;
                  return (
                    <article key={`${i}-${s.grade}`} className="overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-school-ink/5 print:break-inside-avoid">
                      <h3 className={cn('font-display px-6 py-4 text-xl font-semibold', tone.head)}>{s.grade}</h3>
                      <div className="p-6">
                        <TickList items={s.items} tick={tone.tick} />
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <EmptyNote />
            )}
          </div>

          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <SectionTitle id="uniform" Icon={Shirt} title={t('parents.uniform')} intro={t('parents.uniformIntro')} tone="bg-school-maroon text-white" />
              {uniform.length ? (
                <div className="mt-6 rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-school-ink/5">
                  <TickList items={uniform} tick="bg-school-maroon-soft text-school-maroon" />
                </div>
              ) : (
                <EmptyNote />
              )}
            </div>
            <div>
              <SectionTitle id="rules" Icon={ScrollText} title={t('parents.rules')} intro={t('parents.rulesIntro')} tone="bg-school-leaf text-white" />
              {rules.length ? (
                <ol className="mt-6 space-y-3 rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-school-ink/5">
                  {rules.map((rule, i) => (
                    <li key={`${i}-${rule}`} className="flex gap-3 leading-snug text-stone-700">
                      <span className="font-display flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-school-leaf-soft text-sm font-semibold text-school-leaf">
                        {i + 1}
                      </span>
                      <span className="pt-0.5">{rule}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <EmptyNote />
              )}
            </div>
          </div>

          {downloads.length ? (
            <div className="print:hidden">
              <SectionTitle id="downloads" Icon={FileText} title={t('parents.downloads')} intro={t('parents.downloadsIntro')} tone="bg-school-sky text-white" />
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {downloads.map((d, i) => {
                  const label = pick(d.label, d.labelAm);
                  const inner = (
                    <>
                      <FileText size={22} className="shrink-0 text-school-sky" />
                      <span className="min-w-0 flex-1 font-bold text-school-ink">{label}</span>
                      <span className="shrink-0 text-sm font-extrabold text-school-sky">{t('parents.open')}</span>
                    </>
                  );
                  const cls = 'flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-school-ink/5 hover:ring-school-sky/40';
                  return (
                    <li key={`${i}-${d.url}`}>
                      {isInternalLink(d.url) ? (
                        <Link to={d.url} className={cls}>
                          {inner}
                        </Link>
                      ) : (
                        <a href={d.url} target="_blank" rel="noreferrer" className={cls}>
                          {inner}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}
        </div>

        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start print:hidden">
          <p className="flex gap-3 rounded-3xl bg-school-sky-soft p-5 text-sm font-semibold leading-relaxed text-school-ink/80">
            <Info size={18} className="mt-0.5 shrink-0 text-school-sky" />
            <span>
              {t('parents.checkNote')}
              {info.updated ? <span className="mt-2 block text-school-ink/60">{t('parents.updated', { date: date(info.updated) })}</span> : null}
            </span>
          </p>
          <div className="rounded-[2rem] bg-school-maroon p-6 text-white">
            <h2 className="font-display text-xl font-semibold">{t('parents.questionTitle')}</h2>
            <p className="mt-2 text-white/85">{t('parents.questionBody')}</p>
            <a href={telHref(site.phone)} className={cn(btn.sun, 'mt-5 w-full')}>
              <Phone size={18} />
              {site.phone}
            </a>
            <Link to="/faq" className={cn(btn.light, 'mt-3 w-full')}>
              <HelpCircle size={18} />
              {t('parents.faqLink')}
            </Link>
          </div>
        </aside>
      </section>
    </div>
  );
}
