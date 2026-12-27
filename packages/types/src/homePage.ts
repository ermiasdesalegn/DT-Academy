import { DEFAULT_ALUMNI_PAGE, DEFAULT_PARENT_INFO, mergeAlumniPage, mergeParentInfo, type IAlumniPage, type IParentInfo } from './communityPages';

export interface IHomeStat {
  value: string;
  label: string;
}

export interface IHomeCard {
  title: string;
  body: string;
  link: string;
  to: string;
}

export interface IHomeProgram {
  id: string;
  label: string;
  title: string;
  body: string;
}

export interface IHomeWhy {
  title: string;
  body: string;
}

export interface IHomeQuote {
  name: string;
  role: string;
  text: string;
}

export type SchoolEventKind = 'term' | 'holiday' | 'exam' | 'meeting' | 'event';

export const SCHOOL_EVENT_KINDS: SchoolEventKind[] = ['term', 'holiday', 'exam', 'meeting', 'event'];

/** One date on the public school calendar. Dates are YYYY-MM-DD; endDate is optional (multi-day events). */
export interface ISchoolEvent {
  date: string;
  endDate: string;
  kind: SchoolEventKind;
  title: string;
  titleAm: string;
}

export type AnnouncementTone = 'info' | 'urgent' | 'celebrate';

/** The strip shown at the top of every public page when switched on. */
export interface ISiteAnnouncement {
  on: boolean;
  tone: AnnouncementTone;
  text: string;
  textAm: string;
  /** Optional link: a site path such as /admissions or a full https:// address. */
  link: string;
}

export interface IHomePage {
  heroImage: string;
  welcomeImage: string;
  growImage: string;
  programImages: [string, string, string];
  faceImages: [string, string, string];
  yearbookImages: [string, string, string, string, string];
  quoteImage: string;
  heroLine: string;
  enquireLabel: string;
  aboutLabel: string;
  trustLine: string;
  trustBadge: string;
  stats: [IHomeStat, IHomeStat, IHomeStat, IHomeStat];
  cards: [IHomeCard, IHomeCard, IHomeCard, IHomeCard];
  welcomeEyebrow: string;
  welcomeTitle: string;
  programEyebrow: string;
  programTitle: string;
  programs: [IHomeProgram, IHomeProgram, IHomeProgram];
  whyEyebrow: string;
  why: [IHomeWhy, IHomeWhy, IHomeWhy];
  quotesEyebrow: string;
  quotesTitle: string;
  quotes: [IHomeQuote, IHomeQuote];
  ctaEyebrow: string;
  ctaTitle: string;
  ctaButton: string;
  ctaNote: string;
  contactPrompt: string;
  directionsLabel: string;
  directionsUrl: string;
  /** Shared across languages. Empty hides the Telegram buttons. */
  telegramUrl: string;
  announcement: ISiteAnnouncement;
  events: ISchoolEvent[];
  /** Shared across languages: each story holds its English and Amharic text. */
  alumni: IAlumniPage;
  /** Shared across languages: supply lists, uniform, rules and downloads for /parents. */
  parentInfo: IParentInfo;
}

export const DEFAULT_ANNOUNCEMENT: ISiteAnnouncement = {
  on: false,
  tone: 'info',
  text: 'Registration for the new school year is open. Apply online or visit the school office.',
  textAm: 'ለአዲሱ የትምህርት ዘመን ምዝገባ ተጀምሯል። በመስመር ላይ ያመልክቱ ወይም የትምህርት ቤቱን ቢሮ ይጎብኙ።',
  link: '/admissions',
};

/** Ethiopian public holidays, as a starting point. Staff add school dates in the website editor. */
export const DEFAULT_SCHOOL_EVENTS: ISchoolEvent[] = [
  { date: '2027-01-07', endDate: '', kind: 'holiday', title: 'Ethiopian Christmas (Genna)', titleAm: 'ገና' },
  { date: '2027-01-19', endDate: '', kind: 'holiday', title: 'Epiphany (Timket)', titleAm: 'ጥምቀት' },
  { date: '2027-03-02', endDate: '', kind: 'holiday', title: 'Adwa Victory Day', titleAm: 'የዓድዋ ድል በዓል' },
  { date: '2027-04-30', endDate: '', kind: 'holiday', title: 'Good Friday (Siklet)', titleAm: 'ስቅለት' },
  { date: '2027-05-01', endDate: '', kind: 'holiday', title: 'International Labour Day', titleAm: 'የሠራተኞች ቀን' },
  { date: '2027-05-02', endDate: '', kind: 'holiday', title: 'Easter (Fasika)', titleAm: 'ፋሲካ' },
  { date: '2027-05-05', endDate: '', kind: 'holiday', title: "Patriots' Victory Day", titleAm: 'የአርበኞች ቀን' },
  { date: '2027-05-28', endDate: '', kind: 'holiday', title: 'Downfall of the Derg', titleAm: 'ግንቦት 20' },
];

export const DEFAULT_HOME_PAGE: IHomePage = {
  heroImage: '/images/hero-classroom.webp',
  welcomeImage: '/images/classroom-writing.webp',
  growImage: '/images/grow.webp',
  programImages: ['/images/classroom-writing.webp', '/images/classroom-smiles.webp', '/images/playground.webp'],
  faceImages: ['/images/hero-student.webp', '/images/play-together.webp', '/images/playground.webp'],
  yearbookImages: [
    '/images/hero-student.webp',
    '/images/classroom-smiles.webp',
    '/images/playground.webp',
    '/images/play-together.webp',
    '/images/arrival.webp',
  ],
  quoteImage: '/images/classroom-smiles.webp',
  heroLine: 'Kindergarten to Grade 8',
  enquireLabel: 'Enquire now',
  aboutLabel: 'About us',
  trustLine: 'Trusted by families across Debre Tabor.',
  trustBadge: '+2K',
  stats: [
    { value: '2,000+', label: 'Happy students' },
    { value: '60+', label: 'Qualified teachers' },
    { value: 'KG – Grade 8', label: 'Quality education' },
    { value: 'Debre Tabor', label: 'Ethiopia' },
  ],
  cards: [
    {
      title: 'Our school',
      body: 'A warm, safe campus in Debre Tabor where every child is known by name.',
      link: 'Learn more',
      to: '/about',
    },
    {
      title: 'Our programs',
      body: 'Kindergarten through Grade 8, with caring class teachers and subject specialists.',
      link: 'View programs',
      to: '/academics',
    },
    {
      title: 'Enroll your child',
      body: 'Send a short request online or visit the office — we guide you through every step.',
      link: 'How to apply',
      to: '/admissions',
    },
    {
      title: 'Contact us',
      body: 'Questions about pickup, fees or your child’s class? The office is here to help.',
      link: 'Get in touch',
      to: '/contact',
    },
  ],
  welcomeEyebrow: 'Welcome',
  welcomeTitle: 'Welcome to',
  programEyebrow: 'Our grades',
  programTitle: 'From Kindergarten to Grade 8',
  programs: [
    {
      id: 'kg',
      label: 'Kindergarten',
      title: 'Kindergarten',
      body: 'Learning through play, songs and stories. Children build early reading, counting and social skills in a gentle, joyful classroom.',
    },
    {
      id: 'primary',
      label: 'Grades 1–4',
      title: 'Lower primary · Grades 1–4',
      body: 'Strong foundations in reading, writing and mathematics, with a caring class teacher who follows each child closely.',
    },
    {
      id: 'prep',
      label: 'Grades 5–8',
      title: 'Upper primary · Grades 5–8',
      body: 'Subject teachers, science and projects, and steady preparation for national exams — so children leave ready for secondary school.',
    },
  ],
  whyEyebrow: 'Why families choose us',
  why: [
    {
      title: 'Caring teachers',
      body: 'Qualified teachers who know every child by name and keep families informed.',
    },
    {
      title: 'One school, KG to Grade 8',
      body: 'Children grow up with the same friends, the same values and the same high standards.',
    },
    {
      title: 'Families stay connected',
      body: 'Parents follow attendance, report cards and school notices through the family login.',
    },
  ],
  quotesEyebrow: 'From our parents',
  quotesTitle: 'What families tell us',
  quotes: [
    {
      name: 'Ms. Helen Tesfaye',
      role: 'Parent',
      text: 'Our daughter runs to school every morning. The teachers are patient and kind, and the office always answers our questions.',
    },
    {
      name: 'Mr. Abebe Kebede',
      role: 'Parent',
      text: 'My son has grown so much in reading and maths. Following his report card from home makes me feel close to his class.',
    },
  ],
  ctaEyebrow: 'Admissions',
  ctaTitle: 'Give your child a joyful start',
  ctaButton: 'Start your application',
  ctaNote: 'The office will call you back to plan the next steps.',
  contactPrompt: 'Have questions?',
  directionsLabel: 'Get directions',
  directionsUrl: 'https://maps.app.goo.gl/zMk6Dw8TxbPGeQh98',
  telegramUrl: '',
  announcement: DEFAULT_ANNOUNCEMENT,
  events: DEFAULT_SCHOOL_EVENTS,
  alumni: DEFAULT_ALUMNI_PAGE,
  parentInfo: DEFAULT_PARENT_INFO,
};

function str(v: unknown, fallback: string): string {
  return typeof v === 'string' && v.trim() ? v.trim() : fallback;
}

/** Like str, but an empty value is allowed (it clears the field). Missing keeps the fallback. */
function optUrl(v: unknown, fallback: string): string {
  if (typeof v !== 'string') return fallback;
  const t = v.trim().slice(0, 500);
  return t === '' || /^(https?:\/\/|\/|tg:\/\/)/i.test(t) ? t : fallback;
}

function optText(v: unknown, fallback: string, max = 400): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : fallback;
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function mergeAnnouncement(raw: unknown, d: ISiteAnnouncement): ISiteAnnouncement {
  const o = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const tone = o.tone === 'urgent' || o.tone === 'celebrate' || o.tone === 'info' ? o.tone : d.tone;
  return {
    on: typeof o.on === 'boolean' ? o.on : d.on,
    tone,
    text: optText(o.text, d.text),
    textAm: optText(o.textAm, d.textAm),
    link: optUrl(o.link, d.link),
  };
}

function mergeEvents(raw: unknown, d: ISchoolEvent[]): ISchoolEvent[] {
  if (!Array.isArray(raw)) return d.map((e) => ({ ...e }));
  const out: ISchoolEvent[] = [];
  for (const item of raw.slice(0, 120)) {
    if (!item || typeof item !== 'object') continue;
    const o = item as Record<string, unknown>;
    const date = typeof o.date === 'string' ? o.date.trim() : '';
    const title = optText(o.title, '', 160);
    if (!ISO_DATE.test(date) || !title) continue;
    const endRaw = typeof o.endDate === 'string' ? o.endDate.trim() : '';
    const endDate = ISO_DATE.test(endRaw) && endRaw > date ? endRaw : '';
    const kind = SCHOOL_EVENT_KINDS.includes(o.kind as SchoolEventKind) ? (o.kind as SchoolEventKind) : 'event';
    out.push({ date, endDate, kind, title, titleAm: optText(o.titleAm, '', 160) });
  }
  return out.sort((a, b) => a.date.localeCompare(b.date));
}

function arr<T>(v: unknown, fallback: T[], map: (item: unknown, i: number, fb: T) => T): T[] {
  if (!Array.isArray(v) || v.length === 0) return fallback;
  return fallback.map((fb, i) => map(v[i], i, fb));
}

export const DEFAULT_HOME_PAGE_AM: IHomePage = {
  ...DEFAULT_HOME_PAGE,
  heroLine: 'ከኬጂ እስከ 8ኛ ክፍል',
  enquireLabel: 'አሁን ይጠይቁ',
  aboutLabel: 'ስለ እኛ',
  trustLine: 'በመላው ደብረ ታቦር ቤተሰቦች የታመነ።',
  trustBadge: '+2ሺ',
  stats: [
    { value: '2,000+', label: 'ደስተኛ ተማሪዎች' },
    { value: '60+', label: 'ብቁ መምህራን' },
    { value: 'ኬጂ – 8ኛ ክፍል', label: 'ጥራት ያለው ትምህርት' },
    { value: 'ደብረ ታቦር', label: 'ኢትዮጵያ' },
  ],
  cards: [
    {
      title: 'ትምህርት ቤታችን',
      body: 'በደብረ ታቦር እያንዳንዱ ልጅ በስሙ የሚታወቅበት ሞቅ ያለና ደህንነቱ የተጠበቀ ግቢ።',
      link: 'ተጨማሪ ይወቁ',
      to: '/about',
    },
    {
      title: 'ፕሮግራሞቻችን',
      body: 'ከኬጂ እስከ 8ኛ ክፍል፣ ከአሳቢ የክፍል መምህራንና ከትምህርት ባለሙያዎች ጋር።',
      link: 'ፕሮግራሞችን ይመልከቱ',
      to: '/academics',
    },
    {
      title: 'ልጅዎን ይመዝግቡ',
      body: 'አጭር ጥያቄ በመስመር ላይ ይላኩ ወይም ቢሮውን ይጎብኙ — በእያንዳንዱ ደረጃ እንመራዎታለን።',
      link: 'እንዴት መመዝገብ',
      to: '/admissions',
    },
    {
      title: 'ያግኙን',
      body: 'ስለ መውሰጃ፣ ክፍያ ወይም ስለ ልጅዎ ክፍል ጥያቄ አለዎት? ቢሮው ሊረዳዎ ዝግጁ ነው።',
      link: 'ያግኙን',
      to: '/contact',
    },
  ],
  welcomeEyebrow: 'እንኳን ደህና መጡ',
  welcomeTitle: 'እንኳን ደህና መጡ ወደ',
  programEyebrow: 'ክፍሎቻችን',
  programTitle: 'ከኬጂ እስከ 8ኛ ክፍል',
  programs: [
    {
      id: 'kg',
      label: 'ኬጂ',
      title: 'ኪንደርጋርተን',
      body: 'በጨዋታ፣ በመዝሙርና በተረት መማር። ልጆች በረጋና አስደሳች ክፍል ውስጥ የመጀመሪያ የንባብ፣ የቁጥርና የማኅበራዊ ክህሎቶችን ይገነባሉ።',
    },
    {
      id: 'primary',
      label: '1–4ኛ ክፍል',
      title: 'የመጀመሪያ ሳይክል · 1–4ኛ ክፍል',
      body: 'በንባብ፣ በጽሕፈትና በሂሳብ ጠንካራ መሠረት፤ እያንዳንዱን ልጅ በቅርበት ከሚከታተል አሳቢ የክፍል መምህር ጋር።',
    },
    {
      id: 'prep',
      label: '5–8ኛ ክፍል',
      title: 'ሁለተኛ ሳይክል · 5–8ኛ ክፍል',
      body: 'የትምህርት መምህራን፣ ሳይንስና ፕሮጀክቶች፣ እንዲሁም ለብሔራዊ ፈተና ቋሚ ዝግጅት — ልጆች ለሁለተኛ ደረጃ ዝግጁ ሆነው ይወጣሉ።',
    },
  ],
  whyEyebrow: 'ቤተሰቦች ለምን ይመርጡናል',
  why: [
    {
      title: 'አሳቢ መምህራን',
      body: 'እያንዳንዱን ልጅ በስሙ የሚያውቁና ቤተሰቦችን ሁልጊዜ የሚያሳውቁ ብቁ መምህራን።',
    },
    {
      title: 'አንድ ትምህርት ቤት፣ ከኬጂ እስከ 8ኛ',
      body: 'ልጆች ከተመሳሳይ ጓደኞች፣ እሴቶችና ከፍተኛ መስፈርቶች ጋር ያድጋሉ።',
    },
    {
      title: 'ቤተሰቦች ተገናኝተው ይቆያሉ',
      body: 'ወላጆች መገኘትን፣ የውጤት ካርዶችንና የትምህርት ቤት ማስታወቂያዎችን በቤተሰብ መግቢያ ይከታተላሉ።',
    },
  ],
  quotesEyebrow: 'ከወላጆቻችን',
  quotesTitle: 'ቤተሰቦች የሚሉን',
  quotes: [
    {
      name: 'ወ/ሮ ሄለን ተስፋዬ',
      role: 'ወላጅ',
      text: 'ሴት ልጃችን በየጠዋቱ እየሮጠች ወደ ትምህርት ቤት ትሄዳለች። መምህራኑ ታጋሽና ደግ ናቸው፤ ቢሮውም ሁልጊዜ ጥያቄዎቻችንን ይመልሳል።',
    },
    {
      name: 'አቶ አበበ ከበደ',
      role: 'ወላጅ',
      text: 'ልጄ በንባብና በሂሳብ በጣም አድጓል። የውጤት ካርዱን ከቤት መከታተል መቻሌ ለክፍሉ ቅርብ እንድሆን ያደርገኛል።',
    },
  ],
  ctaEyebrow: 'ቅበላ',
  ctaTitle: 'ለልጅዎ አስደሳች ጅማሬ ይስጡ',
  ctaButton: 'ማመልከቻ ይጀምሩ',
  ctaNote: 'ቀጣዩን ደረጃ ለማቀድ ቢሮው መልሶ ይደውልልዎታል።',
  contactPrompt: 'ጥያቄ አለዎት?',
  directionsLabel: 'አቅጣጫ ያግኙ',
  telegramUrl: '',
  announcement: DEFAULT_ANNOUNCEMENT,
  events: DEFAULT_SCHOOL_EVENTS,
  alumni: DEFAULT_ALUMNI_PAGE,
  parentInfo: DEFAULT_PARENT_INFO,
};

export function mergeHomePage(raw: unknown, defaults: IHomePage = DEFAULT_HOME_PAGE): IHomePage {
  const src = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const d = defaults;
  return {
    heroImage: str(src.heroImage, d.heroImage),
    welcomeImage: str(src.welcomeImage, d.welcomeImage),
    growImage: str(src.growImage, d.growImage),
    programImages: arr(src.programImages, [...d.programImages], (item, _i, fb) => str(item, fb)) as IHomePage['programImages'],
    faceImages: arr(src.faceImages, [...d.faceImages], (item, _i, fb) => str(item, fb)) as IHomePage['faceImages'],
    yearbookImages: arr(src.yearbookImages, [...d.yearbookImages], (item, _i, fb) => str(item, fb)) as IHomePage['yearbookImages'],
    quoteImage: str(src.quoteImage, d.quoteImage),
    heroLine: str(src.heroLine, d.heroLine),
    enquireLabel: str(src.enquireLabel, d.enquireLabel),
    aboutLabel: str(src.aboutLabel, d.aboutLabel),
    trustLine: str(src.trustLine, d.trustLine),
    trustBadge: str(src.trustBadge, d.trustBadge),
    stats: arr(src.stats, [...d.stats], (item, _i, fb) => {
      const o = item && typeof item === 'object' ? (item as Record<string, unknown>) : {};
      return { value: str(o.value, fb.value), label: str(o.label, fb.label) };
    }) as IHomePage['stats'],
    cards: arr(src.cards, [...d.cards], (item, _i, fb) => {
      const o = item && typeof item === 'object' ? (item as Record<string, unknown>) : {};
      return {
        title: str(o.title, fb.title),
        body: str(o.body, fb.body),
        link: str(o.link, fb.link),
        to: str(o.to, fb.to),
      };
    }) as IHomePage['cards'],
    welcomeEyebrow: str(src.welcomeEyebrow, d.welcomeEyebrow),
    welcomeTitle: str(src.welcomeTitle, d.welcomeTitle),
    programEyebrow: str(src.programEyebrow, d.programEyebrow),
    programTitle: str(src.programTitle, d.programTitle),
    programs: arr(src.programs, [...d.programs], (item, _i, fb) => {
      const o = item && typeof item === 'object' ? (item as Record<string, unknown>) : {};
      return {
        id: str(o.id, fb.id),
        label: str(o.label, fb.label),
        title: str(o.title, fb.title),
        body: str(o.body, fb.body),
      };
    }) as IHomePage['programs'],
    whyEyebrow: str(src.whyEyebrow, d.whyEyebrow),
    why: arr(src.why, [...d.why], (item, _i, fb) => {
      const o = item && typeof item === 'object' ? (item as Record<string, unknown>) : {};
      return { title: str(o.title, fb.title), body: str(o.body, fb.body) };
    }) as IHomePage['why'],
    quotesEyebrow: str(src.quotesEyebrow, d.quotesEyebrow),
    quotesTitle: str(src.quotesTitle, d.quotesTitle),
    quotes: arr(src.quotes, [...d.quotes], (item, _i, fb) => {
      const o = item && typeof item === 'object' ? (item as Record<string, unknown>) : {};
      return { name: str(o.name, fb.name), role: str(o.role, fb.role), text: str(o.text, fb.text) };
    }) as IHomePage['quotes'],
    ctaEyebrow: str(src.ctaEyebrow, d.ctaEyebrow),
    ctaTitle: str(src.ctaTitle, d.ctaTitle),
    ctaButton: str(src.ctaButton, d.ctaButton),
    ctaNote: str(src.ctaNote, d.ctaNote),
    contactPrompt: str(src.contactPrompt, d.contactPrompt),
    directionsLabel: str(src.directionsLabel, d.directionsLabel),
    directionsUrl: str(src.directionsUrl, d.directionsUrl),
    telegramUrl: optUrl(src.telegramUrl, d.telegramUrl),
    announcement: mergeAnnouncement(src.announcement, d.announcement),
    events: mergeEvents(src.events, d.events),
    alumni: mergeAlumniPage(src.alumni, d.alumni),
    parentInfo: mergeParentInfo(src.parentInfo, d.parentInfo),
  };
}

export function homeWithSharedAssets(text: IHomePage, assets: IHomePage): IHomePage {
  return {
    ...text,
    heroImage: assets.heroImage,
    welcomeImage: assets.welcomeImage,
    growImage: assets.growImage,
    programImages: assets.programImages,
    faceImages: assets.faceImages,
    yearbookImages: assets.yearbookImages,
    quoteImage: assets.quoteImage,
    directionsUrl: assets.directionsUrl,
    telegramUrl: assets.telegramUrl,
    announcement: assets.announcement,
    events: assets.events,
    alumni: assets.alumni,
    parentInfo: assets.parentInfo,
    cards: text.cards.map((card, i) => ({ ...card, to: assets.cards[i]?.to ?? card.to })) as IHomePage['cards'],
    programs: text.programs.map((program, i) => ({
      ...program,
      id: assets.programs[i]?.id ?? program.id,
    })) as IHomePage['programs'],
  };
}

export function parseStatCount(value: string): { n: number; suffix: string } | null {
  const m = value.replace(/,/g, '').match(/^(\d+)(.*)$/);
  if (!m) return null;
  return { n: Number(m[1]), suffix: m[2] ?? '' };
}
