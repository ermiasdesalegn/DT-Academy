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
}

export const DEFAULT_HOME_PAGE: IHomePage = {
  heroImage: '/images/hero-classroom.jpg',
  welcomeImage: '/images/classroom-writing.png',
  growImage: '/images/grow.png',
  programImages: ['/images/classroom-writing.png', '/images/classroom-smiles.png', '/images/playground.jpg'],
  faceImages: ['/images/hero-student.jpg', '/images/play-together.png', '/images/playground.jpg'],
  yearbookImages: [
    '/images/hero-student.jpg',
    '/images/classroom-smiles.png',
    '/images/playground.jpg',
    '/images/play-together.png',
    '/images/arrival.png',
  ],
  quoteImage: '/images/classroom-smiles.png',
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
};

function str(v: unknown, fallback: string): string {
  return typeof v === 'string' && v.trim() ? v.trim() : fallback;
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
