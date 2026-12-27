import { useState } from 'react';
import { visibleGuessRounds, type IAlumniPage, type IGuessRound } from '@dt-academy/types';
import { Eye, HelpCircle, Lightbulb, MessageCircle, Phone, Send, Share2 } from 'lucide-react';
import { btn, SectionHeading } from './kit';
import { telHref } from './extras';
import { useLocale, useT } from '../../hooks/useT';
import { cn } from '../../lib/utils';

type Community = { url: string; kind: 'telegram' | 'facebook' | 'other' } | null;

/** The group where people guess: the page's own community link, or the school's Telegram channel. */
function communityLink(alumni: IAlumniPage, telegramUrl: string): Community {
  const url = alumni.communityUrl || telegramUrl;
  if (!url) return null;
  if (/^(https?:\/\/)?(t\.me|telegram\.me)\//i.test(url) || url.startsWith('tg://')) return { url, kind: 'telegram' };
  if (/^(https?:\/\/)?([a-z]+\.)?(facebook\.com|fb\.com|fb\.me)\//i.test(url)) return { url, kind: 'facebook' };
  return { url, kind: 'other' };
}

function useRoundText(round: IGuessRound) {
  const am = useLocale() === 'am';
  const pick = (en: string, amText: string) => (am && amText.trim() ? amText : en);
  return {
    clue: pick(round.clue, round.clueAm),
    clue2: pick(round.clue2, round.clue2Am),
    now: pick(round.now, round.nowAm),
    story: pick(round.story, round.storyAm),
  };
}

function Photo({ src, label, tone }: { src: string; label: string; tone: string }) {
  return (
    <figure className="relative">
      <img src={src} alt="" loading="lazy" className="aspect-square w-full rounded-[1.75rem] object-cover shadow-md ring-4 ring-white" />
      <figcaption className={cn('absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-extrabold shadow-sm', tone)}>{label}</figcaption>
    </figure>
  );
}

function GuessButton({ community, phone }: { community: Community; phone: string }) {
  const t = useT();
  if (!community) {
    return (
      <a href={telHref(phone)} className={cn(btn.sun, 'w-full sm:w-auto')}>
        <Phone size={18} />
        {t('alumni.guessNoGroup')}
      </a>
    );
  }
  const label =
    community.kind === 'telegram' ? t('alumni.guessTelegram') : community.kind === 'facebook' ? t('alumni.guessFacebook') : t('alumni.guessOther');
  const style = community.kind === 'telegram' ? 'bg-[#229ED9] hover:bg-[#1b8cc2]' : community.kind === 'facebook' ? 'bg-[#1877F2] hover:bg-[#1468d8]' : '';
  return (
    <a
      href={community.url}
      target="_blank"
      rel="noreferrer"
      className={cn(community.kind === 'other' ? btn.sun : cn(btn.primary, style, 'shadow-none'), 'w-full sm:w-auto')}
    >
      {community.kind === 'telegram' ? <Send size={18} /> : <MessageCircle size={18} />}
      {label}
    </a>
  );
}

/** Opens Telegram's share sheet with a link back to this page. */
function ShareLink() {
  const t = useT();
  const url = typeof window === 'undefined' ? '' : `${window.location.origin}/alumni#guess-who`;
  const href = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(t('alumni.shareText'))}`;
  return (
    <a href={href} target="_blank" rel="noreferrer" className={cn(btn.ghost, 'w-full sm:w-auto')}>
      <Share2 size={18} />
      {t('alumni.shareRound')}
    </a>
  );
}

function CurrentRound({ round, community, phone }: { round: IGuessRound; community: Community; phone: string }) {
  const t = useT();
  const text = useRoundText(round);
  const [peek, setPeek] = useState(false);
  const showAnswer = round.revealed && round.name;

  return (
    <div className="mt-10 grid items-center gap-10 rounded-[2.5rem] bg-white p-6 shadow-sm ring-1 ring-school-ink/5 sm:p-10 lg:grid-cols-[minmax(0,420px)_1fr]">
      <div className={cn('grid gap-4', showAnswer && round.nowPhoto ? 'grid-cols-2' : 'grid-cols-1')}>
        <Photo src={round.childPhoto} label={t('alumni.thenLabel')} tone="bg-school-sun text-school-ink" />
        {showAnswer && round.nowPhoto ? <Photo src={round.nowPhoto} label={t('alumni.todayLabel')} tone="bg-school-leaf text-white" /> : null}
      </div>

      <div className="min-w-0">
        {text.clue ? (
          <p className="flex gap-3 rounded-3xl bg-school-sun-soft p-5 text-lg font-semibold leading-relaxed text-school-ink">
            <Lightbulb size={22} className="mt-1 shrink-0 text-[#9a6a06]" />
            <span>
              <span className="block text-xs font-extrabold uppercase tracking-wider text-[#9a6a06]">{t('alumni.clue')}</span>
              {text.clue}
            </span>
          </p>
        ) : null}
        {text.clue2 ? (
          <p className="mt-3 flex gap-3 rounded-3xl bg-school-sky-soft p-5 text-lg font-semibold leading-relaxed text-school-ink">
            <HelpCircle size={22} className="mt-1 shrink-0 text-school-sky" />
            <span>
              <span className="block text-xs font-extrabold uppercase tracking-wider text-school-sky">{t('alumni.clue2')}</span>
              {text.clue2}
            </span>
          </p>
        ) : null}

        {showAnswer ? (
          <div className="mt-6 rounded-3xl bg-school-leaf-soft p-6">
            <p className="text-sm font-extrabold uppercase tracking-wider text-school-leaf">{t('alumni.revealedIs')}</p>
            {peek ? (
              <>
                <h3 className="font-display mt-1 text-3xl font-semibold text-school-ink">{round.name}</h3>
                {text.now ? <p className="mt-1 text-lg font-semibold text-stone-700">{text.now}</p> : null}
                {round.classOf ? <p className="mt-1 text-sm font-bold text-school-maroon">{t('alumni.classOf', { year: round.classOf })}</p> : null}
                {text.story ? <p className="mt-4 whitespace-pre-line leading-relaxed text-stone-700">{text.story}</p> : null}
              </>
            ) : (
              <button type="button" onClick={() => setPeek(true)} className={cn(btn.primary, 'mt-3 bg-school-leaf shadow-none hover:bg-school-leaf/90')}>
                <Eye size={18} />
                {t('alumni.showAnswer')}
              </button>
            )}
          </div>
        ) : (
          <p className="mt-6 font-bold text-school-maroon">{t('alumni.revealSoon')}</p>
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {showAnswer ? null : <GuessButton community={community} phone={phone} />}
          <ShareLink />
        </div>
      </div>
    </div>
  );
}

function PastCard({ round }: { round: IGuessRound }) {
  const t = useT();
  const text = useRoundText(round);
  return (
    <article className="h-full rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-school-ink/5">
      <div className={cn('grid gap-3', round.nowPhoto ? 'grid-cols-2' : 'grid-cols-1')}>
        <Photo src={round.childPhoto} label={t('alumni.thenLabel')} tone="bg-school-sun text-school-ink" />
        {round.nowPhoto ? <Photo src={round.nowPhoto} label={t('alumni.todayLabel')} tone="bg-school-leaf text-white" /> : null}
      </div>
      <h3 className="font-display mt-5 text-xl font-semibold text-school-ink">{round.name}</h3>
      {text.now ? <p className="mt-0.5 font-semibold text-stone-600">{text.now}</p> : null}
      {round.classOf ? <p className="mt-0.5 text-sm font-bold text-school-maroon">{t('alumni.classOf', { year: round.classOf })}</p> : null}
      {text.story ? <p className="mt-3 line-clamp-4 whitespace-pre-line leading-relaxed text-stone-700">{text.story}</p> : null}
    </article>
  );
}

/**
 * The weekly "Guess who?" game on the Alumni page. Guessing and chat happen in the school's
 * Telegram or Facebook group; the page shows this week's photo and clues, then the answer.
 * Renders nothing until staff add a round the person agreed to.
 */
export function GuessWho({ alumni, telegramUrl, phone }: { alumni: IAlumniPage; telegramUrl: string; phone: string }) {
  const t = useT();
  const { current, past } = visibleGuessRounds(alumni.rounds);
  if (!current && !past.length) return null;
  const community = communityLink(alumni, telegramUrl);

  return (
    <>
      {current ? (
        <section id="guess-who" className="scroll-mt-24 bg-school-sun-soft/60 py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHeading eyebrow={t('alumni.guessEyebrow')} title={t('alumni.guessTitle')} intro={t('alumni.guessIntro')} tone="sun" />
            <CurrentRound round={current} community={community} phone={phone} />
          </div>
        </section>
      ) : null}
      {past.length ? (
        <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
          <SectionHeading eyebrow={t('alumni.pastEyebrow')} title={t('alumni.pastTitle')} tone="leaf" />
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {past.map((round, i) => (
              <li key={`${round.name}-${i}`}>
                <PastCard round={round} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
