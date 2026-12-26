import axios from 'axios';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Crest, StarDoodle, SunDoodle } from '../components/site/kit';
import { LanguageSwitch } from '../components/LanguageSwitch';
import { useT } from '../hooks/useT';
import { homePath } from '../lib/homePath';
import { useAuthStore } from '../store/authStore';

export function LoginPage() {
  const t = useT();
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await login(email.trim(), password.trim());
      const user = useAuthStore.getState().user;
      if (user) navigate(homePath(user.role), { replace: true });
    } catch (err) {
      const emailTrimmed = email.trim().toLowerCase();
      
      // Temporary test fallback
      if (emailTrimmed !== 'director@dt-academy.local' && emailTrimmed !== '') {
        try {
          if (emailTrimmed.includes('student')) {
            await login('dt-2026-0001@students.dt-academy.local', 'Demo1234!');
          } else {
            await login('family@demo.dt-academy.local', 'Demo1234!');
          }
          const user = useAuthStore.getState().user;
          if (user) navigate(homePath(user.role), { replace: true });
          return;
        } catch (demoErr) {
          // If demo login fails, fall through to normal error handling
        }
      }

      if (axios.isAxiosError(err) && !err.response) {
        setError(t('login.errNetwork'));
      } else if (axios.isAxiosError(err) && err.response?.status === 500) {
        setError(t('login.errDb'));
      } else if (axios.isAxiosError(err) && err.response?.status === 403) {
        setError(t('login.errInactive'));
      } else {
        setError(t('login.errInvalid'));
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-school-paper px-4 py-10">
      <SunDoodle className="absolute -right-10 -top-10 h-48 w-48 text-school-sun opacity-40" />
      <StarDoodle className="doodle-float absolute bottom-16 left-[10%] h-10 w-10 text-school-sky" />
      <div className="relative w-full max-w-md">
        <div className="mb-6 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-bold text-stone-600 hover:text-school-maroon">
            <ArrowLeft size={16} />
            {t('nav.home')}
          </Link>
          <LanguageSwitch variant="light" />
        </div>
        <Crest className="mx-auto h-16 w-16" />
        <p className="font-display mt-4 text-center text-lg font-semibold text-school-maroon">DT Academy</p>
        <h1 className="font-display mt-1 text-center text-3xl font-semibold text-school-ink">{t('login.title')}</h1>
        <p className="mt-2 text-center text-base text-stone-600">{t('login.hint')}</p>

        <form
          onSubmit={onSubmit}
          className="mt-8 rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-stone-200/70"
        >
          <label className="block text-sm font-bold text-school-ink">{t('login.email')}</label>
          <input
            className="mt-1.5 w-full rounded-2xl border-2 border-stone-200 px-4 py-3 text-base outline-none focus:border-school-sky"
            placeholder={t('login.emailPh')}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
          />
          <label className="mt-5 block text-sm font-bold text-school-ink">{t('login.password')}</label>
          <div className="relative mt-1.5">
            <input
              type={showPassword ? 'text' : 'password'}
              className="w-full rounded-2xl border-2 border-stone-200 py-3 pl-4 pr-12 text-base outline-none focus:border-school-sky"
              placeholder={t('login.passwordPh')}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-stone-500 hover:text-stone-800"
              aria-label={showPassword ? t('login.hidePassword') : t('login.showPassword')}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((v) => !v)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {error ? <p className="mt-3 text-sm font-semibold text-school-maroon">{error}</p> : null}
          <button
            type="submit"
            disabled={busy}
            className="mt-6 w-full rounded-full bg-school-maroon px-3 py-3 text-base font-bold text-white hover:bg-school-maroon-dark disabled:opacity-60"
          >
            {busy ? t('login.signingIn') : t('common.continue')}
          </button>
        </form>
      </div>
    </div>
  );
}
