import { useT } from '../../hooks/useT';

export function AcademicsPage() {
  const t = useT();
  const bands = [
    [t('academics.earlyT'), t('academics.earlyB')],
    [t('academics.primaryT'), t('academics.primaryB')],
    [t('academics.prepT'), t('academics.prepB')],
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-school-red">{t('academics.eyebrow')}</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-school-ink">{t('academics.title')}</h1>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {bands.map(([title, body]) => (
            <article key={title} className="border-t border-stone-200 pt-6">
              <h2 className="font-display text-2xl font-bold text-school-ink">{title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
