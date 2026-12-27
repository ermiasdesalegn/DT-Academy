import axios from 'axios';
import { useEffect, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useT } from '../../hooks/useT';
import { api } from '../../services/api';

const field =
  'mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-slate-400';

/** Lets any signed-in user change their own password. */
export function ChangePasswordDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const t = useT();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [again, setAgain] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!open) return;
    setCurrent('');
    setNext('');
    setAgain('');
    setError('');
    setDone(false);
  }, [open]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (next !== again) {
      setError(t('account.mismatch'));
      return;
    }
    setBusy(true);
    try {
      await api.post('/auth/change-password', { currentPassword: current, newPassword: next });
      setDone(true);
    } catch (err) {
      if (axios.isAxiosError(err) && typeof err.response?.data?.message === 'string') {
        setError(err.response.data.message);
      } else {
        setError(t('account.failed'));
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl border-gray-200 shadow-none sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t('account.changePassword')}</DialogTitle>
          <DialogDescription>{done ? t('account.changed') : t('account.hint')}</DialogDescription>
        </DialogHeader>
        {done ? (
          <Button type="button" onClick={() => onOpenChange(false)}>
            {t('account.close')}
          </Button>
        ) : (
          <form className="grid gap-3" onSubmit={onSubmit}>
            <label className="text-sm">
              <span className="font-medium text-slate-700">{t('account.current')}</span>
              <input
                required
                type="password"
                autoComplete="current-password"
                className={field}
                value={current}
                onChange={(e) => setCurrent(e.target.value)}
              />
            </label>
            <label className="text-sm">
              <span className="font-medium text-slate-700">{t('account.new')}</span>
              <input
                required
                minLength={10}
                type="password"
                autoComplete="new-password"
                className={field}
                value={next}
                onChange={(e) => setNext(e.target.value)}
              />
            </label>
            <label className="text-sm">
              <span className="font-medium text-slate-700">{t('account.again')}</span>
              <input
                required
                minLength={10}
                type="password"
                autoComplete="new-password"
                className={field}
                value={again}
                onChange={(e) => setAgain(e.target.value)}
              />
            </label>
            {error ? <p className="text-sm text-red-600">{error}</p> : null}
            <Button type="submit" disabled={busy}>
              {busy ? t('account.saving') : t('account.save')}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
