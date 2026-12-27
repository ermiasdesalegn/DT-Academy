import {
  blogForLocale,
  DEFAULT_BLOG_POSTS,
  DEFAULT_BLOG_POSTS_AM,
  type IBlogPost,
} from './blog';
import { DEFAULT_HOME_PAGE, DEFAULT_HOME_PAGE_AM, homeWithSharedAssets, type IHomePage } from './homePage';

export type UserRole =
  | 'DIRECTOR'
  | 'IT_ADMIN'
  | 'MANAGER'
  | 'TEACHER'
  | 'PARENT'
  | 'STUDENT';

export const USER_ROLES: UserRole[] = [
  'DIRECTOR',
  'IT_ADMIN',
  'MANAGER',
  'TEACHER',
  'PARENT',
  'STUDENT',
];

export type GradeSheetStatus =
  | 'DRAFT'
  | 'PENDING_APPROVAL'
  | 'APPROVED'
  | 'UNLOCK_REQUESTED';

export type PaymentMethod = 'CASH' | 'BANK_TRANSFER' | 'TELEBIRR' | 'MPESA';

export type PaymentStatus = 'PENDING' | 'VERIFIED' | 'REJECTED';

export type AttendanceStatus = 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED';
export type MemorialKind = 'NOTE' | 'BLOG' | 'PHOTO' | 'VIDEO';
export type MemorialScope = 'STUDENTS' | 'BATCH';
export type JoinRequestStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export type InquiryStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export type AnnouncementAudience = 'ALL' | 'PARENTS' | 'TEACHERS' | 'STUDENTS';

export interface IUser {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  isActive: boolean;
  leftAt?: string;
  leftReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IStudentProfile {
  _id: string;
  userId: string;
  studentIdNumber: string;
  parentId: string;
  gradeLevel: number;
  section: string;
  academicYear: string;
  isActive: boolean;
  isFormer: boolean;
}

export interface ICourse {
  _id: string;
  name: string;
  code: string;
  gradeLevel: number;
  section: string;
  teacherId: string;
  academicYear: string;
  teacherName?: string;
}

export interface IUpsertClassCourseRequest {
  name: string;
  code: string;
  gradeLevel: number;
  section: string;
  academicYear: string;
  teacherId: string;
}

export interface IApplyClassCourseTemplateRequest {
  gradeLevel: number;
  section: string;
  academicYear: string;
}

/** A message sent from the public Contact or Alumni form, saved so none are lost. */
export interface IContactMessage {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  message: string;
  /** Which form it came from. */
  topic: 'contact' | 'alumni';
  /** True once the Telegram notice went through. */
  telegramSent: boolean;
  /** Set when a staff member marks it as dealt with. */
  handledAt?: string;
  handledByName?: string;
  createdAt: string;
}

export interface IJoinRequest {
  _id: string;
  studentName: string;
  parentName: string;
  parentPhone: string;
  parentEmail?: string;
  gradeLevel: number;
  section?: string;
  academicYear?: string;
  note: string;
  status: JoinRequestStatus;
  reviewedAt?: string;
  reviewedById?: string;
  reviewedByName?: string;
  rejectReason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ISubmitJoinRequest {
  studentName: string;
  parentName: string;
  parentPhone: string;
  parentEmail?: string;
  gradeLevel: number;
  section?: string;
  academicYear?: string;
  note: string;
}

export interface IGradeSheet {
  _id: string;
  courseId: string;
  teacherId: string;
  academicYear: string;
  term: number;
  status: GradeSheetStatus;
  submittedAt?: Date;
  approvedBy?: string;
  approvedAt?: Date;
}

export interface IStudentResult {
  _id: string;
  gradeSheetId: string;
  studentId: string;
  testScore: number;
  quizScore: number;
  finalExamScore: number;
  totalScore: number;
  letterGrade: string;
  behavioralRemark?: string;
}

export interface IPayment {
  _id: string;
  parentId: string;
  studentId: string;
  academicYear: string;
  term: number;
  month: number;
  amount: number;
  currency: string;
  method: PaymentMethod;
  referencePNR: string;
  providerRef?: string;
  payerPhone?: string;
  receiptUrl?: string;
  status: PaymentStatus;
  verifiedBy?: string;
  verifiedAt?: Date;
}

export interface IAttendance {
  _id: string;
  studentId: string;
  courseId: string;
  date: Date;
  status: AttendanceStatus;
  recordedBy: string;
}

export interface IInquiry {
  _id: string;
  gradeSheetId: string;
  teacherId: string;
  reason: string;
  status: InquiryStatus;
  resolvedBy?: string;
}

export interface IAnnouncement {
  _id: string;
  title: string;
  content: string;
  audience: AnnouncementAudience;
  authorId: string;
  gradeLevel?: number;
  createdAt: Date;
}

export interface IJwtPayload {
  id: string;
  role: UserRole;
}

export interface IAuthUser {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  isActive: boolean;
  leftAt?: string;
  leftReason?: string;
}

export interface IRegisterRequest {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  phone?: string;
}

export interface ILoginRequest {
  email: string;
  password: string;
}

export interface IAuthResponse {
  token: string;
  user: IAuthUser;
}

export interface IAdmitStudentRequest {
  studentName: string;
  grade: string;
  section: string;
  academicYear: string;
  parentName: string;
  parentPhone: string;
  parentEmail?: string;
  enableStudentLogin?: boolean;
}

export interface IAdmitStudentResponse {
  parent: IAuthUser;
  parentCreated: boolean;
  parentTemporaryPassword?: string;
  student: IAuthUser;
  studentProfile: IStudentProfile;
  studentLoginEnabled: boolean;
  studentTemporaryPassword?: string;
}

export interface IListedUser extends IAuthUser {
  studentProfile?: IStudentProfile;
  fatherName?: string;
  siblings?: { id: string; name: string; isFormer: boolean }[];
}

export interface IPersonHistoryResult {
  subject: string;
  teacherName: string;
  term: number;
  academicYear: string;
  letterGrade: string;
  totalScore: number;
}

export interface IPersonHistoryAttendance {
  courseName: string;
  date: string;
  status: AttendanceStatus;
}

export interface IPersonHistorySheet {
  courseName: string;
  courseCode: string;
  term: number;
  academicYear: string;
  status: GradeSheetStatus;
  submittedAt?: string;
  approvedAt?: string;
}

export interface IPersonHistoryCourse {
  name: string;
  code: string;
  gradeLevel: number;
  section: string;
  academicYear: string;
}

export interface IPersonHistory {
  user: IListedUser;
  results: IPersonHistoryResult[];
  attendance: IPersonHistoryAttendance[];
  attendanceSummary: { present: number; absent: number; late: number; excused: number; total: number };
  coursesTaught: IPersonHistoryCourse[];
  sheets: IPersonHistorySheet[];
  attendanceRecordedCount: number;
}

export interface ISchoolMemorialStudent {
  studentId: string;
  studentName: string;
  studentIdNumber: string;
}

export interface ISchoolMemorial {
  _id: string;
  kind: MemorialKind;
  scope: MemorialScope;
  title: string;
  note: string;
  mediaUrl?: string;
  gradeLevel?: number;
  academicYear?: string;
  section?: string;
  authorName: string;
  createdAt: string;
  students: ISchoolMemorialStudent[];
}

export interface ICreateSchoolMemorialRequest {
  kind: MemorialKind;
  scope: MemorialScope;
  title: string;
  note: string;
  mediaUrl?: string;
  gradeLevel?: number | '';
  academicYear?: string;
  section?: string;
  studentIds?: string[];
}

export type PostKind = 'GENERAL' | 'MEMORY_CHALLENGE';

export interface IPost {
  _id: string;
  kind: PostKind;
  authorId: string;
  authorName: string;
  title?: string;
  content?: string;
  mediaUrls: string[];
  studentId?: string;
  studentName?: string;
  pastPhotoUrl?: string;
  currentPhotoUrl?: string;
  questionText?: string;
  questionType?: 'TEXT' | 'MULTIPLE_CHOICE';
  options?: string[];
  correctAnswer?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ICreatePostRequest {
  kind: PostKind;
  title?: string;
  content?: string;
  mediaUrls?: string[];
  studentId?: string;
  pastPhotoUrl?: string;
  currentPhotoUrl?: string;
  questionText?: string;
  questionType?: 'TEXT' | 'MULTIPLE_CHOICE';
  options?: string[];
  correctAnswer?: string;
}

export interface IFamilyChildTermRanking {
  term: number;
  totalSum: number;
  average: number;
  classRank: number;
  batchRank: number;
  phaseTop3: boolean;
}

export interface IFamilyChild {
  name: string;
  profile: IStudentProfile;
  isFormer?: boolean;
  pendingPayment?: {
    amount: number;
    method: PaymentMethod;
    referencePNR: string;
  };
  tuitionMonths: ITuitionMonth[];
  teachers: IFamilyTeacher[];
  results: IFamilyResult[];
  termRankings?: IFamilyChildTermRanking[];
  attendance: IFamilyAttendance[];
}

export interface ICreatePaymentRequest {
  studentProfileId: string;
  amount: number;
  method: PaymentMethod;
  referencePNR: string;
  academicYear: string;
  term: number;
  month: number;
}

export interface IPaymentListItem extends IPayment {
  parentName: string;
  studentName: string;
  studentIdNumber: string;
}

export interface INamedCount {
  key: string;
  label: string;
  count: number;
}

export interface IInsights {
  students: {
    total: number;
    activePaid: number;
    lockedOverdue: number;
  };
  staff: {
    total: number;
    teachers: number;
    officeAdmin: number;
  };
  family: {
    parents: number;
    parentsWithChildren: number;
    studentLoginsEnabled: number;
  };
  byYear: INamedCount[];
  byGrade: INamedCount[];
  payments: {
    pending: number;
    verified: number;
    rejected: number;
    verifiedAmountEtb: number;
    pendingAmountEtb: number;
    byMethod: { method: string; count: number; amountEtb: number }[];
    byMonth: { month: number; label: string; verified: number; pending: number; amountEtb: number }[];
  };
  grades: {
    draft: number;
    pendingApproval: number;
    approved: number;
    unlockRequested: number;
  };
  atRiskStudents?: {
    studentId: string;
    studentName: string;
    gradeLevel: number;
    riskReason: string;
  }[];
}

export interface IFamilyTeacher {
  subject: string;
  teacherName: string;
}

export interface IFamilyResult {
  subject: string;
  teacherName: string;
  term: number;
  letterGrade: string;
  totalScore: number;
}

export interface IFamilyAttendance {
  courseName: string;
  date: string;
  status: AttendanceStatus;
}

export interface IPortalAnnouncement {
  _id: string;
  title: string;
  content: string;
  audience: AnnouncementAudience;
  gradeLevel?: number;
  createdAt: string;
}

export interface IGradeResultRow {
  studentId: string;
  studentName: string;
  studentIdNumber: string;
  testScore: number;
  quizScore: number;
  finalExamScore: number;
  totalScore: number;
  letterGrade: string;
  behavioralRemark: string;
}

export interface IGradeSheetDetail {
  _id: string;
  courseId: string;
  courseName: string;
  courseCode: string;
  gradeLevel: number;
  section: string;
  academicYear: string;
  term: number;
  status: GradeSheetStatus;
  teacherName: string;
  submittedAt?: string;
  approvedAt?: string;
  openInquiry?: { _id: string; reason: string; status: InquiryStatus };
  rows: IGradeResultRow[];
}

export interface IGradeSheetQueueItem {
  _id: string;
  courseName: string;
  courseCode: string;
  gradeLevel: number;
  section: string;
  academicYear: string;
  term: number;
  status: GradeSheetStatus;
  teacherName: string;
  submittedAt?: string;
  inquiryReason?: string;
  inquiryId?: string;
}

export interface IAttendanceMark {
  studentId: string;
  studentName: string;
  studentIdNumber: string;
  status: AttendanceStatus | null;
}

export interface IAttendanceDay {
  courseId: string;
  courseName: string;
  date: string;
  marks: IAttendanceMark[];
}

export type TuitionMonthStatus = 'PAID' | 'PENDING' | 'UNPAID' | 'UPCOMING';

export interface ITuitionMonth {
  year: number;
  month: number;
  label: string;
  status: TuitionMonthStatus;
  penaltyEtb: number;
  baseEtb: number;
  totalDueEtb: number;
  referencePNR?: string;
}

export interface ISiteLocaleCopy {
  city: string;
  country: string;
  addressLine: string;
  hours: string;
  heroTagline: string;
  heroTitle: string;
  heroBlurb: string;
  welcomeBody: string;
  aboutBody: string;
  footerBlurb: string;
}

export interface ISiteContent {
  schoolName: string;
  city: string;
  country: string;
  addressLine: string;
  phone: string;
  hours: string;
  heroTagline: string;
  heroTitle: string;
  heroBlurb: string;
  welcomeBody: string;
  aboutBody: string;
  footerBlurb: string;
  home: IHomePage;
  copyAm: ISiteLocaleCopy;
  homeAm: IHomePage;
  blog: IBlogPost[];
  blogAm: IBlogPost[];
}

export const DEFAULT_SITE_COPY_AM: ISiteLocaleCopy = {
  city: 'ደብረ ታቦር',
  country: 'ኢትዮጵያ',
  addressLine: 'ዋና በር፣ ደብረ ታቦር፣ ኢትዮጵያ',
  hours: 'ሰኞ–አርብ 8:00–16:00',
  heroTagline: 'ችሎታን ወደ ሕይወት',
  heroTitle: 'ዲቲ አካዳሚ',
  heroBlurb:
    'በደብረ ታቦር ወደ 2,000 ልጆች ከአሳቢ መምህራን ጋር የሚማሩበት፣ የሚጫወቱበትና የሚያድጉበት አስደሳች ከኬጂ እስከ 8ኛ ክፍል ትምህርት ቤት።',
  welcomeBody:
    'በዲቲ አካዳሚ እያንዳንዱ ልጅ ይታወቃል፣ ደህንነቱ ይጠበቃል፣ ይበረታታል። መምህራኖቻችን በንባብ፣ በሂሳብና በመልካም ሥነ ምግባር ጠንካራ መሠረት ይገነባሉ፤ ከኬጂ የመጀመሪያ ቀን እስከ 8ኛ ክፍል የመጨረሻ ቀን ድረስ ከቤተሰቦች ጋር በቅርበት እንሠራለን።',
  aboutBody:
    'ዲቲ አካዳሚ በደብረ ታቦር፣ ኢትዮጵያ ወደ 2,000 ልጆችን የሚያገለግል ከኬጂ እስከ 8ኛ ክፍል ትምህርት ቤት ነው። እያንዳንዱ ልጅ ሊያበራ እንደሚችል እናምናለን። መምህራኖቻችን ጠንካራ ትምህርትን ከእንክብካቤና ከመልካም እሴቶች ጋር ያጣምራሉ፤ ቢሮአችንም ቤተሰቦች የልጃቸውን ሁኔታ ሁልጊዜ እንዲያውቁ ከወላጆች ጋር በቅርበት ይሠራል።',
  footerBlurb:
    'በደብረ ታቦር፣ ኢትዮጵያ የሚገኝ አስደሳች ከኬጂ እስከ 8ኛ ክፍል ትምህርት ቤት። እያንዳንዱ ልጅ ይታወቃል፣ ይበረታታል።',
};

const COPY_AM_KEYS: (keyof ISiteLocaleCopy)[] = [
  'city',
  'country',
  'addressLine',
  'hours',
  'heroTagline',
  'heroTitle',
  'heroBlurb',
  'welcomeBody',
  'aboutBody',
  'footerBlurb',
];

export function mergeSiteCopyAm(raw: unknown): ISiteLocaleCopy {
  const src = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const next = { ...DEFAULT_SITE_COPY_AM };
  for (const key of COPY_AM_KEYS) {
    const value = src[key];
    if (typeof value === 'string' && value.trim()) next[key] = value.trim();
  }
  return next;
}

export function siteForLocale(site: ISiteContent, locale: 'en' | 'am'): ISiteContent {
  const base: ISiteContent = {
    ...site,
    blog: site.blog?.length ? site.blog : DEFAULT_BLOG_POSTS,
    blogAm: site.blogAm ?? DEFAULT_BLOG_POSTS_AM,
  };
  if (locale !== 'am') return base;
  const copy = base.copyAm ?? DEFAULT_SITE_COPY_AM;
  return {
    ...base,
    ...copy,
    home: homeWithSharedAssets(base.homeAm ?? DEFAULT_HOME_PAGE_AM, base.home),
    blog: blogForLocale(base.blog, base.blogAm),
  };
}

export const DEFAULT_SITE_CONTENT: ISiteContent = {
  schoolName: 'DT Academy',
  city: 'Debre Tabor',
  country: 'Ethiopia',
  addressLine: 'Main gate, Debre Tabor, Ethiopia',
  phone: '011 661 4400',
  hours: 'Mon–Fri 8:00–16:00',
  heroTagline: 'Bringing talent to life',
  heroTitle: 'DT Academy',
  heroBlurb:
    'A joyful Kindergarten to Grade 8 school in Debre Tabor, where about 2,000 children learn, play and grow with caring teachers.',
  welcomeBody:
    'At DT Academy, every child is known, safe and encouraged. Our teachers build strong foundations in reading, mathematics and good character, and we work closely with families at every step — from the first day of Kindergarten to the last day of Grade 8.',
  aboutBody:
    'DT Academy is a Kindergarten to Grade 8 school in Debre Tabor, Ethiopia, serving about 2,000 children. We believe every child can shine. Our teachers combine strong academics with care and good values, and our office works closely with parents so that families always know how their child is doing.',
  footerBlurb:
    'A joyful Kindergarten to Grade 8 school in Debre Tabor, Ethiopia, where every child is known and encouraged.',
  home: DEFAULT_HOME_PAGE,
  copyAm: DEFAULT_SITE_COPY_AM,
  homeAm: DEFAULT_HOME_PAGE_AM,
  blog: DEFAULT_BLOG_POSTS,
  blogAm: DEFAULT_BLOG_POSTS_AM,
};

export interface ISetTuitionMonthRequest {
  studentProfileId: string;
  month: number;
  status: 'PAID' | 'UNPAID';
  note?: string;
}

export interface IPaymentStatusLog {
  _id: string;
  studentId: string;
  academicYear: string;
  month: number;
  fromStatus: string;
  toStatus: string;
  note?: string;
  actorId: string;
  actorName: string;
  createdAt: string;
}

export interface ICreateOutstandingPaymentRequest {
  studentProfileId: string;
  method: PaymentMethod;
  referencePNR: string;
}

export interface IClassGroup {
  gradeLevel: number;
  section: string;
  academicYear: string;
  studentCount: number;
  homeroomTeacherId?: string;
  homeroomTeacherName?: string;
}

export interface IClassSubjectCol {
  name: string;
  teacherName: string;
  imported: boolean;
}

export interface IClassOverallRow {
  studentId: string;
  name: string;
  studentIdNumber: string;
  scores: Record<string, number | null>;
  overall: number | null;
  rank: number | null;
}

export interface IClassOverall {
  gradeLevel: number;
  section: string;
  academicYear: string;
  term: number;
  homeroomTeacherName?: string;
  subjects: IClassSubjectCol[];
  rows: IClassOverallRow[];
}

export {
  MONTHLY_TUITION_ETB,
  TUITION_DUE_DAY,
  TUITION_GRACE_DAYS,
  TUITION_PENALTY_ETB,
  TUITION_PENALTY_EVERY_DAYS,
  MONTH_NAMES,
  academicYearNumber,
  termFromMonth,
  tuitionDueDate,
  tuitionGraceEnd,
  tuitionPenaltyEtb,
  monthHasPassed,
  isCurrentMonth,
} from './tuition';

export type {
  IHomeCard,
  IHomePage,
  IHomeProgram,
  IHomeQuote,
  IHomeStat,
  IHomeWhy,
  ISchoolEvent,
  ISiteAnnouncement,
  SchoolEventKind,
  AnnouncementTone,
} from './homePage';
export {
  DEFAULT_ANNOUNCEMENT,
  DEFAULT_HOME_PAGE,
  DEFAULT_HOME_PAGE_AM,
  DEFAULT_SCHOOL_EVENTS,
  SCHOOL_EVENT_KINDS,
  homeWithSharedAssets,
  mergeHomePage,
  parseStatCount,
} from './homePage';
export type { IAlumniPage, IAlumniStory, IGuessRound, IParentDownload, IParentInfo, ISupplyList } from './communityPages';
export {
  DEFAULT_ALUMNI_PAGE,
  DEFAULT_PARENT_INFO,
  emptyGuessRound,
  listLines,
  mergeAlumniPage,
  mergeParentInfo,
  visibleGuessRounds,
} from './communityPages';
export {
  BLOG_CATEGORIES,
  BLOG_CATEGORY_VALUES,
  blogForLocale,
  DEFAULT_BLOG_POSTS,
  DEFAULT_BLOG_POSTS_AM,
  emptyBlogPost,
  mergeBlogPosts,
} from './blog';
export type { BlogCategory, IBlogPost } from './blog';
export { letterFromTotal, scoredResult } from './grades';
