import { Suspense, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, Bell, CalendarDays, ChevronDown, Clock, GraduationCap, MapPin, Menu, Phone, Send, X } from 'lucide-react';
import { DEFAULT_SITE_CONTENT } from '@dt-academy/types';
import { useAuthStore } from '../../store/authStore';
import { homePath } from '../../lib/homePath';
import { cn } from '../../lib/utils';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useLocalizedSite } from '../../hooks/useLocalizedSite';
import { useFormat } from '../../hooks/useFormat';
import { useT } from '../../hooks/useT';
import { usePageTitle } from '../../hooks/usePageTitle';
import { LanguageSwitch } from '../LanguageSwitch';
import { btn, Crest, StarDoodle, SunDoodle, Wave } from '../site/kit';
import { AnnouncementBar, FloatingContact, telHref } from '../site/extras';
import { isFamilyRole, NAV as ROLE_NAV } from './nav';

const PUBLIC_NAV = [
  { to: '/', labelKey: 'nav.home', end: true },
  { to: '/about', labelKey: 'nav.about' },
  { to: '/academics', labelKey: 'nav.academics' },
  { to: '/admissions', labelKey: 'nav.admissions' },
  { to: '/blog', labelKey: 'nav.news' },
  { to: '/contact', labelKey: 'nav.contact' },
];

const MORE_LINKS = [
  { to: '/calendar', labelKey: 'nav.calendar' },
  { to: '/parents', labelKey: 'nav.parents' },
  { to: '/faq', labelKey: 'nav.faq' },
  { to: '/service', labelKey: 'nav.services' },
  { to: '/posts', labelKey: 'nav.challenges' },
  { to: '/alumni', labelKey: 'nav.alumni' },
];


/** Shown for a moment while a page's code loads on a slow connection. */
function PageFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" aria-busy="true">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-school-maroon/15 border-t-school-maroon" />
    </div>
  );
}

export function WebsiteLayout() {
  const { pathname } = useLocation();
  const isPortal = pathname.startsWith('/portal');
  usePageTitle();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={cn('flex min-h-screen flex-col', isPortal ? 'bg-slate-50 text-slate-800' : 'bg-school-paper text-school-ink')}>
      {/* `contents` keeps the sticky header working; the site chrome is left out when printing. */}
      <div className="contents print:hidden">{isPortal ? <PortalHeader /> : <PublicHeader />}</div>
      <main id="main" className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      {isPortal ? null : (
        <div className="contents print:hidden">
          <PublicFooter />
          <FloatingContact />
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Public website header                                               */
/* ------------------------------------------------------------------ */

function PublicHeader() {
  const t = useT();
  const { hours } = useFormat();
  const { pathname } = useLocation();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  const { data: site = DEFAULT_SITE_CONTENT } = useLocalizedSite();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const accountLinks = user ? (
    <>
      <Link to={homePath(user.role)} className="font-bold hover:underline">
        {t('common.dashboard')}
      </Link>
      <button
        type="button"
        className="font-semibold opacity-80 hover:opacity-100"
        onClick={() => {
          logout();
          navigate('/login');
        }}
      >
        {t('common.signOut')}
      </button>
    </>
  ) : (
    <Link to="/login" className="font-bold hover:underline">
      {t('nav.familyStaffLogin')}
    </Link>
  );

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-school-sun px-4 py-2 font-bold text-school-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t('site.skip')}
      </a>

      <AnnouncementBar />

      {/* Utility bar */}
      <div className="bg-school-maroon-dark text-[13px] text-white/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
          <div className="flex min-w-0 items-center gap-5">
            <a href={telHref(site.phone)} className="flex shrink-0 items-center gap-1.5 font-bold hover:text-white">
              <Phone size={14} className="text-school-sun" />
              {site.phone}
            </a>
            <span className="hidden items-center gap-1.5 md:flex">
              <Clock size={14} className="text-school-sun" />
              {hours(site.hours)}
            </span>
            <span className="hidden items-center gap-1.5 truncate lg:flex">
              <MapPin size={14} className="text-school-sun" />
              {site.addressLine}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-4">
            <Link to="/calendar" className="hidden items-center gap-1.5 font-bold hover:text-white md:flex">
              <CalendarDays size={14} className="text-school-sun" />
              {t('nav.calendar')}
            </Link>
            {site.home.telegramUrl ? (
              <a
                href={site.home.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="hidden items-center gap-1.5 font-bold hover:text-white md:flex"
              >
                <Send size={14} className="text-school-sun" />
                {t('site.telegram')}
              </a>
            ) : null}
            <span className="hidden items-center gap-4 sm:flex">{accountLinks}</span>
            <LanguageSwitch variant="dark" />
          </div>
        </div>
      </div>

      {/* Main bar */}
      <header
        className={cn(
          'sticky top-0 z-40 transition-[background-color,box-shadow] duration-300',
          scrolled ? 'bg-white/95 shadow-[0_8px_30px_-18px_rgb(34_32_46/0.35)] backdrop-blur' : 'bg-school-paper'
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-3" aria-label={site.schoolName}>
            <Crest className="h-12 w-12 shrink-0" />
            <span className="leading-tight">
              <span className="font-display block whitespace-nowrap text-xl font-semibold text-school-maroon">{site.schoolName}</span>
              <span className="block whitespace-nowrap text-xs font-bold text-stone-500 lg:hidden xl:block">
                {site.home?.heroLine ?? 'KG – Grade 8'} · {site.city}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {PUBLIC_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'whitespace-nowrap rounded-full px-3 py-2 text-[15px] font-bold transition-colors xl:px-4',
                    isActive ? 'bg-school-maroon-soft text-school-maroon' : 'text-stone-600 hover:bg-white hover:text-school-ink'
                  )
                }
              >
                {t(item.labelKey)}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/admissions" className={cn(btn.sun, 'hidden px-5 py-2.5 sm:inline-flex')}>
              {t('site.applyNow')}
            </Link>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-school-maroon text-white lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={t('site.openMenu')}
              onClick={() => setOpen((v) => !v)}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>

      </header>

      {/* Mobile menu (outside the header so its blur cannot trap the fixed overlay) */}
      {open ? (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t('site.openMenu')}
          className="fixed inset-0 z-50 overflow-y-auto bg-school-maroon lg:hidden"
        >
          <SunDoodle className="pointer-events-none absolute -right-8 bottom-24 h-40 w-40 text-school-sun opacity-20" />
          <div className="relative flex items-center justify-between px-4 py-3">
            <Link to="/" className="flex items-center gap-3 text-white">
              <Crest className="h-12 w-12" light />
              <span className="font-display text-xl font-semibold">{site.schoolName}</span>
            </Link>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-school-maroon"
              aria-label={t('site.closeMenu')}
              onClick={() => setOpen(false)}
            >
              <X size={22} />
            </button>
          </div>
          <nav className="relative flex flex-col gap-1 px-5 pb-10 pt-2" aria-label="Main">
            {PUBLIC_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'font-display rounded-2xl px-4 py-3 text-2xl font-semibold',
                    isActive ? 'bg-white text-school-maroon' : 'text-white hover:bg-white/10'
                  )
                }
              >
                {t(item.labelKey)}
              </NavLink>
            ))}
            <div className="mt-4 flex flex-wrap gap-2 px-2">
              {MORE_LINKS.map((item) => (
                <Link key={item.to} to={item.to} className="rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white">
                  {t(item.labelKey)}
                </Link>
              ))}
            </div>
            <div className="mt-6 grid gap-3 px-2">
              <Link to="/admissions" className={btn.sun}>
                {t('site.applyNow')}
              </Link>
              <a href={telHref(site.phone)} className={btn.light}>
                <Phone size={18} />
                {t('site.callUs')} · {site.phone}
              </a>
              {site.home.telegramUrl ? (
                <a href={site.home.telegramUrl} target="_blank" rel="noreferrer" className={cn(btn.light, 'text-[#1b7fb0]')}>
                  <Send size={18} />
                  {t('site.telegramJoin')}
                </a>
              ) : null}
            </div>
            <div className="mt-6 flex items-center gap-4 px-3 text-sm text-white/90">{accountLinks}</div>
          </nav>
        </div>
      ) : null}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Public website footer                                               */
/* ------------------------------------------------------------------ */

function PublicFooter() {
  const t = useT();
  const { hours } = useFormat();
  const { data: site = DEFAULT_SITE_CONTENT } = useLocalizedSite();
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-auto text-white">
      <Wave fill="var(--color-school-maroon)" className="-mb-px" />
      <div className="relative overflow-hidden bg-school-maroon">
        <StarDoodle className="doodle-float absolute right-[12%] top-8 h-8 w-8 text-school-sun" />
        <SunDoodle className="absolute -bottom-10 -left-10 h-44 w-44 text-school-sun opacity-15" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-12 pt-6 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <Crest className="h-14 w-14" light />
              <span className="font-display text-2xl font-semibold">{site.schoolName}</span>
            </Link>
            <p className="mt-4 max-w-xs text-base leading-relaxed text-white/80">{site.footerBlurb}</p>
            <p className="font-display mt-5 inline-block rounded-2xl bg-white/10 px-4 py-2 text-lg font-medium text-school-sun">
              “{t('common.motto')}”
            </p>
          </div>
          <FooterList title={t('footer.explore')} links={PUBLIC_NAV} />
          <FooterList
            title={t('footer.admissions')}
            links={[{ to: '/admissions', labelKey: 'nav.howToApply' }, ...MORE_LINKS, { to: '/login', labelKey: 'nav.familyStaffLogin' }]}
          />
          <div>
            <p className="font-display text-lg font-semibold text-school-sun">{t('footer.visit')}</p>
            <ul className="mt-4 space-y-3 text-base text-white/85">
              <li className="flex gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-school-sun" />
                {site.addressLine}
              </li>
              <li>
                <a href={telHref(site.phone)} className="flex gap-3 hover:text-white">
                  <Phone size={18} className="mt-1 shrink-0 text-school-sun" />
                  {site.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock size={18} className="mt-1 shrink-0 text-school-sun" />
                {hours(site.hours)}
              </li>
              {site.home.telegramUrl ? (
                <li>
                  <a href={site.home.telegramUrl} target="_blank" rel="noreferrer" className="flex gap-3 hover:text-white">
                    <Send size={18} className="mt-1 shrink-0 text-school-sun" />
                    {t('site.telegramJoin')}
                  </a>
                </li>
              ) : null}
            </ul>
            <a
              href={site.home?.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className={cn(btn.light, 'mt-6 px-5 py-2.5 text-sm')}
            >
              <MapPin size={16} />
              {site.home?.directionsLabel}
            </a>
          </div>
        </div>
        <div className="relative border-t border-white/15">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 pb-24 pt-5 text-sm text-white/70 sm:px-6 md:pb-5">
            <p>{t('footer.copyright', { year: String(year) })}</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 font-bold text-white/85 hover:text-white"
            >
              <ArrowUp size={16} />
              {t('footer.backToTop')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterList({ title, links }: { title: string; links: { to: string; labelKey: string }[] }) {
  const t = useT();
  return (
    <div>
      <p className="font-display text-lg font-semibold text-school-sun">{title}</p>
      <ul className="mt-4 space-y-2.5 text-base text-white/85">
        {links.map((item) => (
          <li key={item.to}>
            <Link to={item.to} className="hover:text-white hover:underline">
              {t(item.labelKey)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Family portal header (signed-in parents and students)               */
/* ------------------------------------------------------------------ */

function PortalHeader() {
  const t = useT();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const headerNav =
    user && isFamilyRole(user.role)
      ? ROLE_NAV[user.role].map((item) => ({ to: item.to, labelKey: item.labelKey, end: item.end }))
      : PUBLIC_NAV;
  const initials = user?.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!profileRef.current?.contains(e.target as Node)) setProfileOpen(false);
    }
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white text-slate-800">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to={user ? homePath(user.role) : '/'} className="flex items-center gap-2.5">
          <Crest className="h-9 w-9" />
          <span className="font-display text-lg font-semibold text-school-maroon">DT Academy</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-stone-500 lg:flex">
          {headerNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => (isActive ? 'text-school-maroon' : 'hover:text-stone-800')}
            >
              {t(item.labelKey)}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <LanguageSwitch variant="light" />
          {user ? (
            <>
              <button
                type="button"
                className="rounded-full p-2 text-stone-500 hover:bg-slate-100 hover:text-stone-800"
                aria-label={t('common.notifications')}
                onClick={() => navigate('/portal/dashboard')}
              >
                <Bell size={18} />
              </button>
              <div className="relative" ref={profileRef}>
                <button
                  type="button"
                  className="flex items-center gap-2 rounded-full py-0.5 pl-0.5 pr-2 hover:bg-slate-100"
                  aria-expanded={profileOpen}
                  aria-haspopup="menu"
                  aria-label={t('common.accountMenu')}
                  onClick={() => setProfileOpen((v) => !v)}
                >
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-school-maroon-soft text-[10px] font-bold text-school-maroon">
                      {initials || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden max-w-[9rem] truncate text-sm font-semibold text-stone-800 sm:inline">{user.name}</span>
                  <ChevronDown size={14} className="hidden text-stone-400 sm:block" />
                </button>
                {profileOpen ? (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-48 overflow-hidden rounded-xl border border-stone-200 bg-white py-1 text-stone-800 shadow-lg"
                  >
                    <p className="truncate px-3 py-2 text-xs text-stone-500">{user.name}</p>
                    <button
                      type="button"
                      role="menuitem"
                      className="w-full px-3 py-2 text-left text-sm font-medium hover:bg-stone-50"
                      onClick={() => {
                        setProfileOpen(false);
                        logout();
                        navigate('/login');
                      }}
                    >
                      {t('common.signOut')}
                    </button>
                  </div>
                ) : null}
              </div>
            </>
          ) : (
            <Link to="/login" className="inline-flex items-center gap-1.5 text-sm font-bold text-school-maroon">
              <GraduationCap size={16} />
              {t('common.signIn')}
            </Link>
          )}
        </div>
      </div>
      <nav className="flex gap-1 overflow-x-auto border-t border-stone-200/80 px-4 py-2 lg:hidden">
        {headerNav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              cn('shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold', isActive ? 'bg-school-maroon text-white' : 'text-stone-600')
            }
          >
            {t(item.labelKey)}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
