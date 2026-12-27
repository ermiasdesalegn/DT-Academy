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
