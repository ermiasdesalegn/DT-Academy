import { useState } from 'react';
import { Check, Link2, Send } from 'lucide-react';
import { useT } from '../../hooks/useT';

/** Share the current page on Telegram or WhatsApp, or copy its link. */
export function ShareRow({ title }: { title: string }) {
  const t = useT();
  const [copied, setCopied] = useState(false);
  const url = typeof window === 'undefined' ? '' : window.location.href.split('#')[0];
  const telegram = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`;
  const pill =
    'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ring-1 ring-stone-200 bg-white text-school-ink hover:text-school-maroon';

  function copy() {
    void navigator.clipboard
      ?.writeText(url)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => undefined);
  }

  return (
    <div className="flex flex-wrap items-center gap-3 border-t border-stone-200 pt-6">
      <span className="text-sm font-bold text-stone-500">{t('blog.share')}</span>
      <a href={telegram} target="_blank" rel="noreferrer" className={pill}>
        <Send size={16} className="text-[#229ED9]" />
        Telegram
      </a>
      <a href={whatsapp} target="_blank" rel="noreferrer" className={pill}>
        <span aria-hidden className="text-[#25D366]">●</span>
        WhatsApp
      </a>
      <button type="button" onClick={copy} className={pill}>
        {copied ? <Check size={16} className="text-school-leaf" /> : <Link2 size={16} />}
        {copied ? t('blog.copied') : t('blog.copyLink')}
      </button>
    </div>
  );
}
