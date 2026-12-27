import { Link } from 'react-router-dom';
import { btn, StarDoodle, SunDoodle } from '../components/site/kit';
import { useT } from '../hooks/useT';

export function NotFoundPage() {
  const t = useT();
  return (
    <div className="relative mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center overflow-hidden px-4 py-20 text-center">
      <SunDoodle className="absolute right-0 top-10 h-24 w-24 text-school-sun opacity-40" />
      <StarDoodle className="doodle-float absolute left-6 top-24 h-8 w-8 text-school-sky" />
      <p className="font-display text-8xl font-semibold text-school-maroon">404</p>
      <h1 className="font-display mt-4 text-3xl font-semibold text-school-ink">{t('common.notFoundTitle')}</h1>
      <p className="mt-3 text-lg text-stone-600">{t('common.notFoundBody')}</p>
      <Link to="/" className={`${btn.primary} mt-8`}>
        {t('common.notFoundHome')}
      </Link>
    </div>
  );
}
