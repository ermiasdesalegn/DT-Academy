import type { Request, Response } from 'express';
import type { IContactMessage } from '@dt-academy/types';
import { isEmailConfigured, sendContactEmail, type ContactMessage } from '../lib/mail';
import { prisma } from '../lib/prisma';
import { isTelegramConfigured, sendContactTelegram, sendTelegramTest, telegramStatus } from '../lib/telegram';

const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function clientKey(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) return forwarded.split(',')[0]!.trim();
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function allow(ip: string): boolean {
  const now = Date.now();
  const prev = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (prev.length >= MAX_PER_WINDOW) {
    hits.set(ip, prev);
    return false;
  }
  prev.push(now);
  hits.set(ip, prev);
  return true;
}

function parseBody(body: unknown): ContactMessage | null {
  if (!body || typeof body !== 'object') return null;
  const src = body as Record<string, unknown>;
  const name = typeof src.name === 'string' ? src.name.trim() : '';
  const phone = typeof src.phone === 'string' ? src.phone.trim() : '';
  const message = typeof src.message === 'string' ? src.message.trim() : '';
  const emailRaw = typeof src.email === 'string' ? src.email.trim() : '';
  if (name.length < 2 || name.length > 120) return null;
  if (phone.length < 6 || phone.length > 40) return null;
  if (message.length < 8 || message.length > 4000) return null;
  if (emailRaw && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailRaw)) return null;
  return {
    name,
    phone,
    message,
    ...(emailRaw ? { email: emailRaw } : {}),
    ...(src.topic === 'alumni' ? { topic: 'alumni' as const } : {}),
  };
}

/** Forms send a hidden `website` field (always empty for people) and how long the form was open. */
const MIN_FILL_MS = 2500;

function looksLikeBot(body: unknown): boolean {
  if (!body || typeof body !== 'object') return false;
  const src = body as Record<string, unknown>;
  if (typeof src.website === 'string' && src.website.trim() !== '') return true;
  if (typeof src.elapsedMs === 'number' && Number.isFinite(src.elapsedMs) && src.elapsedMs < MIN_FILL_MS) return true;
  return false;
}

export async function submitContact(req: Request, res: Response): Promise<void> {
  if (!allow(clientKey(req))) {
    res.status(429).json({ message: 'Too many messages. Wait a few minutes or call the office.' });
    return;
  }
  if (looksLikeBot(req.body)) {
    // Answer like a normal send, so bots learn nothing, but keep and forward nothing.
    console.info('[contact] dropped a message that tripped the spam trap');
    res.json({ ok: true });
    return;
  }
  const parsed = parseBody(req.body);
  if (!parsed) {
    res.status(400).json({ message: 'Enter your name, a working phone, and a short message.' });
    return;
  }
  // Save first, so the message is kept even if Telegram or email is down.
  let savedId: string | null = null;
  try {
    const row = await prisma.contactMessage.create({
      data: {
        name: parsed.name,
        phone: parsed.phone,
        email: parsed.email ?? null,
        message: parsed.message,
        topic: parsed.topic ?? 'contact',
      },
      select: { id: true },
    });
    savedId = row.id;
  } catch (err) {
    console.error('[contact] could not save message', err instanceof Error ? err.message : err);
  }

  const [telegramSent, emailResult] = await Promise.all([
    sendContactTelegram(parsed),
    isEmailConfigured()
      ? sendContactEmail(parsed).catch((err: unknown) => {
          console.error('[contact] email failed', err instanceof Error ? err.message : err);
          return { ok: false as const, status: 502, message: '' };
        })
      : Promise.resolve(null),
  ]);

  if (savedId && telegramSent) {
    await prisma.contactMessage
      .update({ where: { id: savedId }, data: { telegramSent: true } })
      .catch(() => undefined);
  }

  const delivered = Boolean(savedId) || telegramSent || Boolean(emailResult?.ok);
  if (!delivered) {
    if (!isTelegramConfigured() && !isEmailConfigured()) {
      // Nothing is set up at all: keep the old development behaviour.
      const fallback = await sendContactEmail(parsed);
      if (fallback.ok) {
        res.json({ ok: true });
        return;
      }
    }
    res.status(503).json({ message: 'Could not send the message. Call the office or try again later.' });
    return;
  }
  res.json({ ok: true });
}

type MessageRow = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  message: string;
  topic: string;
  telegramSent: boolean;
  handledAt: Date | null;
  createdAt: Date;
  handledBy?: { name: string } | null;
};

function mapMessage(row: MessageRow): IContactMessage {
  return {
    _id: row.id,
    name: row.name,
    phone: row.phone,
    ...(row.email ? { email: row.email } : {}),
    message: row.message,
    topic: row.topic === 'alumni' ? 'alumni' : 'contact',
    telegramSent: row.telegramSent,
    ...(row.handledAt ? { handledAt: row.handledAt.toISOString() } : {}),
    ...(row.handledBy?.name ? { handledByName: row.handledBy.name } : {}),
    createdAt: row.createdAt.toISOString(),
  };
}

/** Staff inbox: newest first. `?status=open` (default), `handled` or `all`. */
export async function listContactMessages(req: Request, res: Response): Promise<void> {
  const status = req.query.status === 'handled' || req.query.status === 'all' ? req.query.status : 'open';
  const rows = await prisma.contactMessage.findMany({
    where: status === 'all' ? undefined : { handledAt: status === 'open' ? null : { not: null } },
    orderBy: { createdAt: 'desc' },
    // The full list is used for the Excel download, so allow more there.
    take: status === 'all' ? 2000 : 200,
    include: { handledBy: { select: { name: true } } },
  });
  res.json({ messages: rows.map(mapMessage) });
}

/** Mark a message as dealt with, or (with `{ handled: false }`) open it again. */
export async function setContactMessageHandled(req: Request, res: Response): Promise<void> {
  const id = String(req.params.id ?? '');
  const handled = (req.body as { handled?: unknown } | undefined)?.handled !== false;
  const found = await prisma.contactMessage.findUnique({ where: { id }, select: { id: true } });
  if (!found) {
    res.status(404).json({ message: 'Message not found' });
    return;
  }
  const row = await prisma.contactMessage.update({
    where: { id },
    data: handled ? { handledAt: new Date(), handledById: req.user?.id ?? null } : { handledAt: null, handledById: null },
    include: { handledBy: { select: { name: true } } },
  });
  res.json({ message: mapMessage(row) });
}

/** Whether Telegram is set up and the bot can reach the chat. Posts nothing. */
export async function getTelegramStatus(_req: Request, res: Response): Promise<void> {
  res.json(await telegramStatus());
}

/** Send one test line to the Telegram chat, so staff can see it works. */
export async function postTelegramTest(req: Request, res: Response): Promise<void> {
  const user = req.user ? await prisma.user.findUnique({ where: { id: req.user.id }, select: { name: true } }) : null;
  const r = await sendTelegramTest(user?.name || 'a staff member');
  if (!r.ok) {
    res.status(502).json({ message: r.problem || 'Telegram did not accept the message.' });
    return;
  }
  res.json({ ok: true });
}

/** How many messages still wait for an answer, for the menu badge. */
export async function countOpenContactMessages(_req: Request, res: Response): Promise<void> {
  const open = await prisma.contactMessage.count({ where: { handledAt: null } });
  res.json({ open });
}
