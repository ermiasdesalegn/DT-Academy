import { useId, type ChangeEvent, type ReactNode } from 'react';
import { ImagePlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useT } from '../../hooks/useT';
import { LIBRARY_PHOTOS } from '../../lib/schoolPhotos';

/* Form pieces shared by the website editor sections. */

function NoPhoto() {
  return <div className="flex h-full w-full items-center justify-center text-xs font-medium text-slate-400">No photo</div>;
}

export function Section({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-base font-semibold text-slate-900">{title}</h2>
      {hint ? <p className="mt-1 text-sm text-slate-500">{hint}</p> : null}
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

export function Field({
  label,
  value,
  onChange,
  rows,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <label className="block text-sm">
      <span className="font-medium text-slate-700">{label}</span>
      {rows ? (
        <textarea
          required
          rows={rows}
          className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <Input required className="mt-1.5" value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}

/** A text input that may be left empty (unlike Field, which is required). */
export function OptionalField({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  rows,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  rows?: number;
}) {
  return (
    <label className="block text-sm">
      <span className="font-medium text-slate-700">{label}</span>
      {rows ? (
        <textarea
          rows={rows}
          placeholder={placeholder}
          className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <Input type={type} placeholder={placeholder} className="mt-1.5" value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}

export function ImageField({
  label,
  src,
  uploading,
  onFile,
  onPickSrc,
  layout = 'row',
}: {
  label: string;
  src: string;
  uploading: boolean;
  onFile: (file: File) => void;
  onPickSrc: (src: string) => void;
  layout?: 'row' | 'tile';
}) {
  const t = useT();
  const inputId = useId();
  const inLibrary = LIBRARY_PHOTOS.some((p) => p.src === src);

  function pick(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) onFile(file);
    e.target.value = '';
  }

  const fileInput = (
    <input
      id={inputId}
      type="file"
      accept="image/jpeg,image/png,image/webp,image/gif"
      disabled={uploading}
      className="hidden"
      onChange={pick}
    />
  );

  const library = (
    <label className="block text-xs font-medium text-slate-600">
      School photo library
      <select
        className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
        value={inLibrary ? src : ''}
        onChange={(e) => {
          if (e.target.value) onPickSrc(e.target.value);
        }}
      >
        <option value="">{inLibrary ? 'Library photo selected' : 'Choose a lasting photo'}</option>
        {LIBRARY_PHOTOS.map((p) => (
          <option key={`${p.src}-${p.label}`} value={p.src}>
            {p.label}
          </option>
        ))}
      </select>
    </label>
  );

  const uploadNote = (
    <p className="text-[11px] leading-snug text-slate-500">{t('websiteEditor.uploadNote')}</p>
  );

  if (layout === 'tile') {
    return (
      <article className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="aspect-[4/3] bg-slate-100">
          {src ? <img src={src} alt="" className="h-full w-full object-cover" /> : <NoPhoto />}
        </div>
        <div className="flex flex-1 flex-col gap-2 p-3">
          <p className="text-sm font-semibold text-slate-800">{label}</p>
          {library}
          {fileInput}
          <Button type="button" variant="outline" size="sm" className="w-full" disabled={uploading} onClick={() => document.getElementById(inputId)?.click()}>
            <ImagePlus />
            {uploading ? t('websiteEditor.uploading') : t('websiteEditor.uploadMedia')}
          </Button>
          {uploadNote}
          <p className="break-all text-[11px] leading-snug text-slate-400" title={src}>
            {src}
          </p>
        </div>
      </article>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/80">
      <p className="border-b border-slate-200 px-4 py-2 text-sm font-semibold text-slate-800">{label}</p>
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-start">
        {src ? (
          <img src={src} alt="" className="h-40 w-full rounded-lg object-cover ring-1 ring-slate-200 sm:h-36 sm:w-56 sm:shrink-0" />
        ) : (
          <div className="h-40 w-full overflow-hidden rounded-lg ring-1 ring-slate-200 sm:h-36 sm:w-56 sm:shrink-0">
            <NoPhoto />
          </div>
        )}
        <div className="min-w-0 flex-1 space-y-3">
          {library}
          {fileInput}
          <Button type="button" variant="outline" size="sm" disabled={uploading} onClick={() => document.getElementById(inputId)?.click()}>
            <ImagePlus />
            {uploading ? t('websiteEditor.uploading') : t('websiteEditor.uploadMedia')}
          </Button>
          {uploadNote}
          <p className="break-all text-xs text-slate-400" title={src}>
            {src}
          </p>
        </div>
      </div>
    </div>
  );
}
