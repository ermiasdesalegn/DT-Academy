import { env } from '../config/env';
import type { ContactMessage } from './mail';

export function isTelegramConfigured(): boolean {
  return Boolean(env.telegramBotToken && env.telegramChatId);
}

function messageText(input: ContactMessage): string {
  const heading = input.topic === 'alumni' ? 'New alumni message' : 'New website message';
  const lines = [
    `${heading} from ${input.name}`,
    `Phone: ${input.phone}`,
    ...(input.email ? [`Email: ${input.email}`] : []),
    '',
    input.message,
    '',
    `All messages: ${env.publicWebUrl.replace(/\/+$/, '')}/admin/messages`,
  ];
  // Telegram caps a message at 4096 characters.
  return lines.join('\n').slice(0, 4000);
}

/** Post a website message to the school's Telegram chat. Never throws. */
export async function sendContactTelegram(input: ContactMessage): Promise<boolean> {
  if (!isTelegramConfigured()) return false;
  try {
    const res = await fetch(`https://api.telegram.org/bot${env.telegramBotToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: env.telegramChatId,
        text: messageText(input),
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      console.warn('[contact] Telegram send failed', res.status, detail.slice(0, 200));
      return false;
    }
    return true;
  } catch (err) {
    console.warn('[contact] Telegram send failed', err instanceof Error ? err.message : err);
    return false;
  }
}

export type TelegramStatus =
  | { configured: false }
  | { configured: true; ok: true; botName: string; chatTitle: string }
  | { configured: true; ok: false; problem: string };

async function call<T>(method: string, body: Record<string, unknown>): Promise<{ ok: true; result: T } | { ok: false; description: string }> {
  try {
    const res = await fetch(`https://api.telegram.org/bot${env.telegramBotToken}/${method}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    });
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; result?: T; description?: string };
    if (data.ok && data.result !== undefined) return { ok: true, result: data.result };
    return { ok: false, description: data.description || `HTTP ${res.status}` };
  } catch (err) {
    return { ok: false, description: err instanceof Error ? err.message : 'network error' };
  }
}

/** Check the bot token and that the bot can see the chat, without posting anything. */
export async function telegramStatus(): Promise<TelegramStatus> {
  if (!isTelegramConfigured()) return { configured: false };
  const me = await call<{ username?: string; first_name?: string }>('getMe', {});
  if (!me.ok) return { configured: true, ok: false, problem: `The bot token was refused (${me.description}).` };
  const chat = await call<{ title?: string; first_name?: string; username?: string }>('getChat', { chat_id: env.telegramChatId });
  if (!chat.ok) {
    return {
      configured: true,
      ok: false,
      problem: `The bot cannot reach chat ${env.telegramChatId} (${chat.description}). Add the bot to the group and check the chat id.`,
    };
  }
  return {
    configured: true,
    ok: true,
    botName: me.result.username ? `@${me.result.username}` : me.result.first_name || 'bot',
    chatTitle: chat.result.title || chat.result.first_name || chat.result.username || String(env.telegramChatId),
  };
}

/** Post a short test line to the chat. */
export async function sendTelegramTest(byName: string): Promise<{ ok: boolean; problem?: string }> {
  if (!isTelegramConfigured()) return { ok: false, problem: 'Telegram is not set up yet.' };
  const r = await call('sendMessage', {
    chat_id: env.telegramChatId,
    text: `Test from the DT Academy website, sent by ${byName}. Website messages will arrive here.`,
    disable_web_page_preview: true,
  });
  return r.ok ? { ok: true } : { ok: false, problem: r.description };
}
