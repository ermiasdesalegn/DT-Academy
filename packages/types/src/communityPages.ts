/**
 * Content for the Alumni and Parent info pages. Staff edit both in the website editor.
 * Each item holds its English and Amharic text side by side, like the calendar dates.
 * Lists (supplies, uniform, rules) are plain text with one item per line.
 */

/** A former pupil's "where are they now" story. */
export interface IAlumniStory {
  name: string;
  /** Year they left DT Academy, e.g. "2012" or "2004 E.C.". */
  classOf: string;
  /** What they do now, e.g. "Nurse at Debre Tabor Hospital". */
  now: string;
  nowAm: string;
  story: string;
  storyAm: string;
  /** Optional photo; empty shows their initials. */
  photo: string;
}

/**
 * One week of the "Guess who?" game: a childhood photo and clues, then the answer.
 * The first round in the list is this week's; other rounds show only once revealed.
 */
export interface IGuessRound {
  /** Staff confirm the person (or their parent, if under 18) agreed. Rounds without it never show. */
  consent: boolean;
  childPhoto: string;
  clue: string;
  clueAm: string;
  /** Optional second clue, usually added mid-week. */
  clue2: string;
  clue2Am: string;
  revealed: boolean;
  name: string;
  classOf: string;
  now: string;
  nowAm: string;
  story: string;
  storyAm: string;
  nowPhoto: string;
}

export interface IAlumniPage {
  /** Optional page intro; empty uses the built-in text. */
  intro: string;
  introAm: string;
  stories: IAlumniStory[];
  /** Where people guess and talk: a Telegram group or a Facebook group. Empty falls back to the Telegram channel link. */
  communityUrl: string;
  rounds: IGuessRound[];
}

/** The supply list for one grade or group of grades. */
export interface ISupplyList {
  grade: string;
  gradeAm: string;
  items: string;
  itemsAm: string;
}

/** A file or page parents can open, such as a PDF on Google Drive. */
export interface IParentDownload {
  label: string;
  labelAm: string;
  url: string;
}

export interface IParentInfo {
  supplies: ISupplyList[];
  uniform: string;
  uniformAm: string;
  rules: string;
  rulesAm: string;
  downloads: IParentDownload[];
  /** YYYY-MM-DD the lists were last checked; empty hides the note. */
  updated: string;
}

export const DEFAULT_ALUMNI_PAGE: IAlumniPage = {
  intro: '',
  introAm: '',
  stories: [],
  communityUrl: '',
  rounds: [],
};

export function emptyGuessRound(): IGuessRound {
  return {
    consent: false,
    childPhoto: '',
    clue: '',
    clueAm: '',
    clue2: '',
    clue2Am: '',
    revealed: false,
    name: '',
    classOf: '',
    now: '',
    nowAm: '',
    story: '',
    storyAm: '',
    nowPhoto: '',
  };
}

/** Rounds the public may see: this week's (if agreed to) and every agreed round already revealed. */
export function visibleGuessRounds(rounds: IGuessRound[]): { current: IGuessRound | null; past: IGuessRound[] } {
  const [first, ...rest] = rounds;
  const current = first && first.consent && first.childPhoto ? first : null;
  const past = rest.filter((r) => r.consent && r.revealed && r.childPhoto && r.name);
  return { current, past };
}

/** Typical examples to start from. The school should check them against its own lists. */
export const DEFAULT_PARENT_INFO: IParentInfo = {
  supplies: [
    {
      grade: 'Kindergarten',
      gradeAm: 'መዋለ ሕፃናት',
      items: [
        '2 large exercise books',
        '1 box of colouring pencils',
        '2 pencils, an eraser and a sharpener',
        '1 glue stick',
        'A small towel and a water bottle',
        'A change of clothes in a named bag',
      ].join('\n'),
      itemsAm: [
        '2 ትልልቅ ደብተሮች',
        '1 ሳጥን የቀለም እርሳሶች',
        '2 እርሳሶች፣ ላጲስ እና መቅረጫ',
        '1 ማጣበቂያ',
        'ትንሽ ፎጣ እና የውሃ መያዣ',
        'ስም የተጻፈበት ቦርሳ ውስጥ ቅያሪ ልብስ',
      ].join('\n'),
    },
    {
      grade: 'Grades 1–4',
      gradeAm: 'ከ1ኛ–4ኛ ክፍል',
      items: [
        '8 exercise books (one per subject)',
        '4 pencils, an eraser and a sharpener',
        '1 ruler (30 cm)',
        '1 box of colouring pencils',
        'A school bag and a water bottle',
      ].join('\n'),
      itemsAm: [
        '8 ደብተሮች (ለእያንዳንዱ ትምህርት አንድ)',
        '4 እርሳሶች፣ ላጲስ እና መቅረጫ',
        '1 ማስመሪያ (30 ሴ.ሜ)',
        '1 ሳጥን የቀለም እርሳሶች',
        'የትምህርት ቤት ቦርሳ እና የውሃ መያዣ',
      ].join('\n'),
    },
    {
      grade: 'Grades 5–8',
      gradeAm: 'ከ5ኛ–8ኛ ክፍል',
      items: [
        '10 exercise books (one per subject)',
        'Blue and black pens, pencils and an eraser',
        'A geometry set and a ruler',
        'A simple calculator (Grades 7–8)',
        'An English and Amharic dictionary, if you have one',
      ].join('\n'),
      itemsAm: [
        '10 ደብተሮች (ለእያንዳንዱ ትምህርት አንድ)',
        'ሰማያዊ እና ጥቁር እስክሪብቶ፣ እርሳስ እና ላጲስ',
        'የጂኦሜትሪ መሣሪያ እና ማስመሪያ',
        'ቀላል ካልኩሌተር (ለ7ኛ–8ኛ ክፍል)',
        'ካለዎት የእንግሊዝኛ እና የአማርኛ መዝገበ ቃላት',
      ].join('\n'),
    },
  ],
  uniform: [
    'Maroon sweater or vest with the school badge',
    'Light blue shirt',
    'Dark trousers or skirt',
    'Black school shoes and dark socks',
    'Sports kit on PE days',
  ].join('\n'),
  uniformAm: [
    'የትምህርት ቤቱ አርማ ያለበት ቡናማ-ቀይ ሹራብ ወይም ሰደርያ',
    'ፈዛዛ ሰማያዊ ሸሚዝ',
    'ጥቁር ሱሪ ወይም ቀሚስ',
    'ጥቁር የትምህርት ቤት ጫማ እና ጥቁር ካልሲ',
    'በስፖርት ቀናት የስፖርት ልብስ',
  ].join('\n'),
  rules: [
    'Arrive on time, before the morning bell.',
    'Wear the full uniform every school day.',
    'Tell the office in writing or by phone if your child will be absent.',
    'Only the adults named on the admission form may collect a child.',
    'Be kind and respectful to everyone, and look after school property.',
    'Phones and valuables stay at home.',
  ].join('\n'),
  rulesAm: [
    'ከጠዋቱ ደወል በፊት በሰዓቱ ይድረሱ።',
    'በየትምህርት ቀኑ ሙሉ የደንብ ልብስ ይልበሱ።',
    'ልጅዎ የሚቀር ከሆነ ለቢሮው በጽሑፍ ወይም በስልክ ያሳውቁ።',
    'ልጅን መውሰድ የሚችሉት በመመዝገቢያ ቅጹ ላይ የተጠቀሱት አዋቂዎች ብቻ ናቸው።',
    'ለሁሉም ደግ እና አክባሪ ይሁኑ፤ የትምህርት ቤቱን ንብረት ይጠብቁ።',
    'ስልኮች እና ውድ ዕቃዎች ቤት ይቀራሉ።',
  ].join('\n'),
  downloads: [],
  updated: '',
};

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function text(v: unknown, max: number): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

/** A link staff may use: a site path, or a full http(s) address. */
function link(v: unknown): string {
  const t = text(v, 500);
  return /^(https?:\/\/|\/)/i.test(t) ? t : '';
}

function obj(v: unknown): Record<string, unknown> | null {
  return v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : null;
}

export function mergeAlumniPage(raw: unknown, d: IAlumniPage = DEFAULT_ALUMNI_PAGE): IAlumniPage {
  const o = obj(raw);
  if (!o) return { ...d, stories: d.stories.map((s) => ({ ...s })), rounds: d.rounds.map((r) => ({ ...r })) };
  const stories: IAlumniStory[] = [];
  for (const item of Array.isArray(o.stories) ? o.stories.slice(0, 60) : []) {
    const s = obj(item);
    if (!s) continue;
    const name = text(s.name, 120);
    if (!name) continue;
    stories.push({
      name,
      classOf: text(s.classOf, 40),
      now: text(s.now, 160),
      nowAm: text(s.nowAm, 160),
      story: text(s.story, 1500),
      storyAm: text(s.storyAm, 1500),
      photo: link(s.photo),
    });
  }
  const rounds: IGuessRound[] = [];
  for (const item of Array.isArray(o.rounds) ? o.rounds.slice(0, 100) : []) {
    const r = obj(item);
    if (!r) continue;
    const childPhoto = link(r.childPhoto);
    if (!childPhoto) continue;
    rounds.push({
      consent: r.consent === true,
      childPhoto,
      clue: text(r.clue, 300),
      clueAm: text(r.clueAm, 300),
      clue2: text(r.clue2, 300),
      clue2Am: text(r.clue2Am, 300),
      revealed: r.revealed === true,
      name: text(r.name, 120),
      classOf: text(r.classOf, 40),
      now: text(r.now, 160),
      nowAm: text(r.nowAm, 160),
      story: text(r.story, 1500),
      storyAm: text(r.storyAm, 1500),
      nowPhoto: link(r.nowPhoto),
    });
  }
  return {
    intro: typeof o.intro === 'string' ? text(o.intro, 800) : d.intro,
    introAm: typeof o.introAm === 'string' ? text(o.introAm, 800) : d.introAm,
    stories: Array.isArray(o.stories) ? stories : d.stories.map((s) => ({ ...s })),
    communityUrl: typeof o.communityUrl === 'string' ? link(o.communityUrl) : d.communityUrl,
    rounds: Array.isArray(o.rounds) ? rounds : d.rounds.map((r) => ({ ...r })),
  };
}

export function mergeParentInfo(raw: unknown, d: IParentInfo = DEFAULT_PARENT_INFO): IParentInfo {
  const o = obj(raw);
  if (!o) return { ...d, supplies: d.supplies.map((s) => ({ ...s })), downloads: d.downloads.map((x) => ({ ...x })) };
  const supplies: ISupplyList[] = [];
  for (const item of Array.isArray(o.supplies) ? o.supplies.slice(0, 20) : []) {
    const s = obj(item);
    if (!s) continue;
    const grade = text(s.grade, 80);
    if (!grade) continue;
    supplies.push({ grade, gradeAm: text(s.gradeAm, 80), items: text(s.items, 3000), itemsAm: text(s.itemsAm, 3000) });
  }
  const downloads: IParentDownload[] = [];
  for (const item of Array.isArray(o.downloads) ? o.downloads.slice(0, 20) : []) {
    const s = obj(item);
    if (!s) continue;
    const label = text(s.label, 120);
    const url = link(s.url);
    if (!label || !url) continue;
    downloads.push({ label, labelAm: text(s.labelAm, 120), url });
  }
  const str = (key: 'uniform' | 'uniformAm' | 'rules' | 'rulesAm') =>
    typeof o[key] === 'string' ? text(o[key], 3000) : d[key];
  const updated = text(o.updated, 10);
  return {
    supplies: Array.isArray(o.supplies) ? supplies : d.supplies.map((s) => ({ ...s })),
    uniform: str('uniform'),
    uniformAm: str('uniformAm'),
    rules: str('rules'),
    rulesAm: str('rulesAm'),
    downloads: Array.isArray(o.downloads) ? downloads : d.downloads.map((x) => ({ ...x })),
    updated: typeof o.updated === 'string' ? (ISO_DATE.test(updated) ? updated : '') : d.updated,
  };
}

/** Split a one-item-per-line list, dropping blank lines and any leading bullet a user typed. */
export function listLines(value: string): string[] {
  return value
    .split('\n')
    .map((line) => line.replace(/^\s*(?:[-*•·]|\d+[.)])\s*/, '').trim())
    .filter(Boolean);
}
