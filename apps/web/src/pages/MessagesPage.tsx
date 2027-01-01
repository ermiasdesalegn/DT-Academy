import { useState } from 'react';
import axios from 'axios';
import { Check, RotateCcw, Phone, Mail, Send, Download } from 'lucide-react';
import type { IContactMessage } from '@dt-academy/types';
import { api } from '../services/api';
import { downloadText, messagesToCsv } from '../lib/messagesCsv';
import { Button } from '@/components/ui/button';
import { PageLoader } from '../components/layouts/PageLoader';
import { PageHeader } from '../components/layouts/Page';
import {
  useContactMessages,
  useSetMessageHandled,
  useTelegramStatus,
  useTelegramTest,
  type MessageFilter,
} from '../hooks/useContactMessages';
import { useT } from '../hooks/useT';

const FILTERS: { id: MessageFilter; key: string }[] = [
  { id: 'open', key: 'messagesOffice.filterOpen' },
  { id: 'handled', key: 'messagesOffice.filterHandled' },
  { id: 'all', key: 'messagesOffice.filterAll' },
];

export function MessagesPage() {
  const t = useT();
  const [filter, setFilter] = useState<MessageFilter>('open');
  const list = useContactMessages(filter);
  const setHandled = useSetMessageHandled();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const rows = list.data ?? [];

  const [exporting, setExporting] = useState(false);

  function exportAll() {
    setError('');
    setExporting(true);
    api
      .get<{ messages: IContactMessage[] }>('/contact/messages', { params: { status: 'all' } })
      .then(({ data }) => {
        const day = new Date().toISOString().slice(0, 10);
        downloadText(`dt-academy-messages-${day}.csv`, messagesToCsv(data.messages));
      })
      .catch(() => setError(t('messagesOffice.exportError')))
      .finally(() => setExporting(false));
  }

  function toggle(id: string, handled: boolean) {
    setError('');
    setBusyId(id);
    void setHandled
      .mutateAsync({ id, handled })
      .catch(() => setError(t('messagesOffice.saveError')))
      .finally(() => setBusyId(null));
  }

  return (
    <div>
      <PageHeader title={t('messagesOffice.title')} subtitle={t('messagesOffice.hint')} />
      <TelegramPanel />

      <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="inline-flex rounded-full bg-slate-100 p-0.5 text-sm font-semibold" role="group">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            className={`rounded-full px-3 py-1 ${filter === f.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
            onClick={() => setFilter(f.id)}
          >
            {t(f.key)}
          </button>
        ))}
      </div>
        <Button type="button" size="sm" variant="outline" disabled={exporting} onClick={exportAll}>
          <Download />
          {exporting ? t('messagesOffice.exporting') : t('messagesOffice.export')}
        </Button>
      </div>

      {list.isLoading ? (
        <div className="mt-6">
          <PageLoader label={t('messagesOffice.loading')} />
        </div>
      ) : list.isError ? (
        <p className="mt-6 text-sm text-red-600">{t('messagesOffice.loadError')}</p>
      ) : rows.length === 0 ? (
        <p className="mt-6 text-sm text-slate-500">
          {filter === 'open' ? t('messagesOffice.emptyOpen') : t('messagesOffice.empty')}
        </p>
      ) : (
        <ul className="mt-6 space-y-4">
          {rows.map((row) => (
            <li
              key={row._id}
              className={`rounded-2xl border bg-white p-5 ${row.handledAt ? 'border-slate-200 opacity-75' : 'border-slate-300'}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-2 text-base font-semibold text-slate-900">
                    {row.name}
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                        row.topic === 'alumni' ? 'bg-amber-100 text-amber-900' : 'bg-sky-100 text-sky-900'
                      }`}
                    >
                      {row.topic === 'alumni' ? t('messagesOffice.topicAlumni') : t('messagesOffice.topicContact')}
                    </span>
                  </p>
                  <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
                    <a href={`tel:${row.phone.replace(/\s+/g, '')}`} className="inline-flex items-center gap-1 hover:underline">
                      <Phone className="size-3.5" aria-hidden />
                      {row.phone}
                    </a>
                    {row.email ? (
                      <a href={`mailto:${row.email}`} className="inline-flex items-center gap-1 break-all hover:underline">
                        <Mail className="size-3.5" aria-hidden />
                        {row.email}
                      </a>
                    ) : null}
                  </p>
                </div>
                <div className="text-right text-xs text-slate-400">
                  <p>{new Date(row.createdAt).toLocaleString()}</p>
                  <p className="mt-0.5">{row.telegramSent ? t('messagesOffice.sentTelegram') : t('messagesOffice.notSentTelegram')}</p>
                </div>
              </div>
              <p className="mt-3 whitespace-pre-wrap break-words text-sm text-slate-700">{row.message}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                {row.handledAt ? (
                  <>
                    <p className="text-xs text-slate-500">
                      {t('messagesOffice.handledBy', {
                        name: row.handledByName ?? '—',
                        date: new Date(row.handledAt).toLocaleDateString(),
                      })}
                    </p>
                    <Button type="button" variant="outline" size="sm" disabled={busyId === row._id} onClick={() => toggle(row._id, false)}>
                      <RotateCcw />
                      {t('messagesOffice.reopen')}
                    </Button>
                  </>
                ) : (
                  <Button type="button" size="sm" disabled={busyId === row._id} onClick={() => toggle(row._id, true)}>
                    <Check />
                    {t('messagesOffice.markHandled')}
                  </Button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
      {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}
    </div>
  );
}

function TelegramPanel() {
  const t = useT();
  const status = useTelegramStatus();
  const test = useTelegramTest();
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);
  const s = status.data;

  function sendTest() {
    setResult(null);
    test
      .mutateAsync()
      .then(() => setResult({ ok: true, text: t('messagesOffice.tgTestSent') }))
      .catch((err: unknown) => {
        const msg =
          axios.isAxiosError(err) && err.response?.data && typeof err.response.data === 'object' && 'message' in err.response.data
            ? String((err.response.data as { message: string }).message)
            : t('messagesOffice.tgTestFailed');
        setResult({ ok: false, text: msg });
      });
  }

  let tone = 'border-slate-200 bg-slate-50 text-slate-700';
  let text = t('messagesOffice.tgChecking');
  if (status.isError) {
    text = t('messagesOffice.tgCheckFailed');
  } else if (s && !s.configured) {
    tone = 'border-amber-200 bg-amber-50 text-amber-950';
    text = t('messagesOffice.tgNotSetUp');
  } else if (s && s.configured && !s.ok) {
    tone = 'border-red-200 bg-red-50 text-red-900';
    text = t('messagesOffice.tgProblem', { problem: s.problem });
  } else if (s && s.configured && s.ok) {
    tone = 'border-emerald-200 bg-emerald-50 text-emerald-950';
    text = t('messagesOffice.tgConnected', { bot: s.botName, chat: s.chatTitle });
  }

  return (
    <div className={`mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm ${tone}`}>
      <p className="min-w-0 flex-1">{text}</p>
      {s && s.configured ? (
        <Button type="button" size="sm" variant="outline" disabled={test.isPending} onClick={sendTest}>
          <Send />
          {test.isPending ? t('messagesOffice.tgSending') : t('messagesOffice.tgTest')}
        </Button>
      ) : null}
      {result ? (
        <p className={`w-full text-xs ${result.ok ? 'text-emerald-800' : 'text-red-700'}`}>{result.text}</p>
      ) : null}
    </div>
  );
}
