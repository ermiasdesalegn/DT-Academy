import type { ReactNode } from 'react';
import type { IAlumniPage, IAlumniStory, IHomePage, IParentDownload, IParentInfo, ISupplyList } from '@dt-academy/types';
import { ChevronDown, ChevronUp, Plus, Trash2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ImageField, OptionalField, Section } from './fields';

type ReplaceImage = (key: string, apply: (url: string) => void, file: File) => void;
/** Updates the latest form state, so an upload that finishes later does not undo other edits. */
type UpdateHome = (fn: (home: IHomePage) => IHomePage) => void;

const LIST_HINT = 'One item per line.';

function move<T>(list: T[], index: number, dir: -1 | 1): T[] {
  const to = index + dir;
  if (to < 0 || to >= list.length) return list;
  const next = [...list];
  [next[index], next[to]] = [next[to]!, next[index]!];
  return next;
}

/** A bordered row with a heading, move buttons and a remove button. */
function ItemCard({
  label,
  index,
  count,
  onMove,
  onRemove,
  children,
}: {
  label: string;
  index: number;
  count: number;
  onMove?: (dir: -1 | 1) => void;
  onRemove: () => void;
  children: ReactNode;
}) {
  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex flex-wrap items-center gap-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
        <div className="ml-auto flex gap-2">
          {onMove ? (
            <>
              <Button type="button" size="sm" variant="outline" disabled={index === 0} onClick={() => onMove(-1)} aria-label="Move up">
                <ChevronUp />
              </Button>
              <Button type="button" size="sm" variant="outline" disabled={index === count - 1} onClick={() => onMove(1)} aria-label="Move down">
                <ChevronDown />
              </Button>
            </>
          ) : null}
          <Button type="button" size="sm" variant="outline" className="text-red-700" onClick={onRemove}>
            <Trash2 />
            Remove
          </Button>
        </div>
      </div>
      {children}
    </div>
  );
}

/** Two side-by-side fields for the English and Amharic text of one item. */
function Bilingual({
  label,
  en,
  am,
  onEn,
  onAm,
  rows,
  placeholder,
}: {
  label: string;
  en: string;
  am: string;
  onEn: (v: string) => void;
  onAm: (v: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <OptionalField label={`${label} (English)`} value={en} onChange={onEn} rows={rows} placeholder={placeholder} />
      <OptionalField label={`${label} (Amharic)`} value={am} onChange={onAm} rows={rows} placeholder={placeholder} />
    </div>
  );
}

export function ParentInfoEditor({ home, updateHome }: { home: IHomePage; updateHome: UpdateHome }) {
  const info = home.parentInfo;
  const edit = (fn: (p: IParentInfo) => IParentInfo) => updateHome((h) => ({ ...h, parentInfo: fn(h.parentInfo) }));
  const set = (patch: Partial<IParentInfo>) => edit((p) => ({ ...p, ...patch }));
  const setSupplies = (fn: (list: ISupplyList[]) => ISupplyList[]) => edit((p) => ({ ...p, supplies: fn(p.supplies) }));
  const patchSupply = (i: number, patch: Partial<ISupplyList>) => setSupplies((list) => list.map((s, j) => (j === i ? { ...s, ...patch } : s)));
  const setDownloads = (fn: (list: IParentDownload[]) => IParentDownload[]) => edit((p) => ({ ...p, downloads: fn(p.downloads) }));
  const patchDownload = (i: number, patch: Partial<IParentDownload>) =>
    setDownloads((list) => list.map((d, j) => (j === i ? { ...d, ...patch } : d)));

  return (
    <Section
      title="Parent info page"
      hint="Shown on /parents. Lists take one item per line. A list left empty shows “The school will post this soon”. Amharic visitors see the Amharic text, or the English where it is empty."
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-sm font-semibold text-slate-800">Supply lists</h3>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setSupplies((list) => [...list, { grade: '', gradeAm: '', items: '', itemsAm: '' }])}
          >
            <Plus />
            Add class
          </Button>
        </div>
        {info.supplies.map((s, i) => (
          <ItemCard
            key={i}
            label={`List ${i + 1}`}
            index={i}
            count={info.supplies.length}
            onMove={(dir) => setSupplies((list) => move(list, i, dir))}
            onRemove={() => setSupplies((list) => list.filter((_, j) => j !== i))}
          >
            <Bilingual
              label="Class"
              placeholder="e.g. Grades 1–4"
              en={s.grade}
              am={s.gradeAm}
              onEn={(v) => patchSupply(i, { grade: v })}
              onAm={(v) => patchSupply(i, { gradeAm: v })}
            />
            <Bilingual
              label="Items"
              rows={6}
              placeholder={LIST_HINT}
              en={s.items}
              am={s.itemsAm}
              onEn={(v) => patchSupply(i, { items: v })}
              onAm={(v) => patchSupply(i, { itemsAm: v })}
            />
            {!s.grade.trim() ? <p className="text-xs font-medium text-amber-700">An English class name is needed, or this list is not saved.</p> : null}
          </ItemCard>
        ))}
      </div>

      <Bilingual
        label="Uniform"
        rows={5}
        placeholder={LIST_HINT}
        en={info.uniform}
        am={info.uniformAm}
        onEn={(v) => set({ uniform: v })}
        onAm={(v) => set({ uniformAm: v })}
      />
      <Bilingual
        label="School rules"
        rows={6}
        placeholder={LIST_HINT}
        en={info.rules}
        am={info.rulesAm}
        onEn={(v) => set({ rules: v })}
        onAm={(v) => set({ rulesAm: v })}
      />

      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-sm font-semibold text-slate-800">Forms and files</h3>
          <Button type="button" variant="outline" size="sm" onClick={() => setDownloads((list) => [...list, { label: '', labelAm: '', url: '' }])}>
            <Plus />
            Add file
          </Button>
        </div>
        <p className="text-sm text-slate-500">
          Upload the file somewhere parents can open it, such as Google Drive set to “Anyone with the link”, and paste the link here.
        </p>
        {info.downloads.map((d, i) => (
          <ItemCard key={i} label={`File ${i + 1}`} index={i} count={info.downloads.length} onRemove={() => setDownloads((list) => list.filter((_, j) => j !== i))}>
            <Bilingual
              label="Name"
              placeholder="e.g. Admission form"
              en={d.label}
              am={d.labelAm}
              onEn={(v) => patchDownload(i, { label: v })}
              onAm={(v) => patchDownload(i, { labelAm: v })}
            />
            <OptionalField label="Link" placeholder="https://…" value={d.url} onChange={(v) => patchDownload(i, { url: v })} />
            {!d.label.trim() || !/^(https?:\/\/|\/)/i.test(d.url.trim()) ? (
              <p className="text-xs font-medium text-amber-700">An English name and a link starting with https:// are needed, or this file is not saved.</p>
            ) : null}
          </ItemCard>
        ))}
      </div>

      <div className="max-w-xs">
        <OptionalField label="Lists last checked on (optional)" type="date" value={info.updated} onChange={(v) => set({ updated: v })} />
      </div>
    </Section>
  );
}

export function AlumniEditor({
  home,
  updateHome,
  busyKey,
  replaceImage,
}: {
  home: IHomePage;
  updateHome: UpdateHome;
  busyKey: string | null;
  replaceImage: ReplaceImage;
}) {
  const alumni = home.alumni;
  const edit = (fn: (a: IAlumniPage) => IAlumniPage) => updateHome((h) => ({ ...h, alumni: fn(h.alumni) }));
  const set = (patch: Partial<IAlumniPage>) => edit((a) => ({ ...a, ...patch }));
  const setStories = (fn: (list: IAlumniStory[]) => IAlumniStory[]) => edit((a) => ({ ...a, stories: fn(a.stories) }));
  const patchStory = (i: number, patch: Partial<IAlumniStory>) => setStories((list) => list.map((s, j) => (j === i ? { ...s, ...patch } : s)));

  return (
    <Section
      title="Alumni page"
      hint="Shown on /alumni. Add a story only with the former pupil’s permission. Messages from the page’s form go to the office inbox, like the contact form."
    >
      <Bilingual
        label="Intro (optional)"
        rows={3}
        placeholder="Leave empty to use the built-in text."
        en={alumni.intro}
        am={alumni.introAm}
        onEn={(v) => set({ intro: v })}
        onAm={(v) => set({ introAm: v })}
      />
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-sm font-semibold text-slate-800">Where are they now</h3>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setStories((list) => [...list, { name: '', classOf: '', now: '', nowAm: '', story: '', storyAm: '', photo: '' }])}
        >
          <Plus />
          Add story
        </Button>
      </div>
      {alumni.stories.length === 0 ? <p className="text-sm text-slate-500">No stories yet. The page invites former pupils to send theirs.</p> : null}
      {alumni.stories.map((story, i) => (
        <ItemCard
          key={i}
          label={`Story ${i + 1}`}
          index={i}
          count={alumni.stories.length}
          onMove={(dir) => setStories((list) => move(list, i, dir))}
          onRemove={() => setStories((list) => list.filter((_, j) => j !== i))}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <OptionalField label="Name" value={story.name} onChange={(v) => patchStory(i, { name: v })} />
            <OptionalField label="Year they left" placeholder="e.g. 2012 or 2004 E.C." value={story.classOf} onChange={(v) => patchStory(i, { classOf: v })} />
          </div>
          <Bilingual
            label="What they do now"
            placeholder="e.g. Nurse at Debre Tabor Hospital"
            en={story.now}
            am={story.nowAm}
            onEn={(v) => patchStory(i, { now: v })}
            onAm={(v) => patchStory(i, { nowAm: v })}
          />
          <Bilingual
            label="Story"
            rows={5}
            en={story.story}
            am={story.storyAm}
            onEn={(v) => patchStory(i, { story: v })}
            onAm={(v) => patchStory(i, { storyAm: v })}
          />
          <ImageField
            label="Photo (optional: their initials show without one)"
            src={story.photo}
            uploading={busyKey === `alumni-${i}`}
            onFile={(file) => replaceImage(`alumni-${i}`, (url) => patchStory(i, { photo: url }), file)}
            onPickSrc={(url) => patchStory(i, { photo: url })}
          />
          {story.photo ? (
            <Button type="button" size="sm" variant="outline" onClick={() => patchStory(i, { photo: '' })}>
              <X />
              Remove photo
            </Button>
          ) : null}
          {!story.name.trim() ? <p className="text-xs font-medium text-amber-700">A name is needed, or this story is not saved.</p> : null}
        </ItemCard>
      ))}
    </Section>
  );
}
