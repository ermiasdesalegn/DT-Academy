import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { lazy, Suspense, useEffect, useState, type ComponentType, type ReactNode } from 'react';
import { WebsiteLayout } from './components/layouts/WebsiteLayout';
import { ProtectedRoute } from './components/layouts/ProtectedRoute';
import { StaffLayout } from './components/layouts/StaffLayout';
import { RoleGate } from './components/layouts/RoleGate';
import { homePath } from './lib/homePath';
import { useAuthStore } from './store/authStore';
import { HomePage } from './pages/public/Home';
// import { PayTuitionPage } from './pages/PayTuitionPage';
// import { TuitionOfficePage } from './pages/TuitionOfficePage';
import { ScreenLoader } from './components/ScreenLoader';
import { useLocaleStore } from './store/localeStore';
import { useT } from './hooks/useT';

/** Load a page only when it is first visited, so the home page stays small. */
function lazyPage<K extends string>(load: () => Promise<Record<K, ComponentType>>, name: K) {
  return lazy(() => load().then((m) => ({ default: m[name] })));
}

const LoginPage = lazyPage(() => import('./pages/LoginPage'), 'LoginPage');
const AboutPage = lazyPage(() => import('./pages/public/About'), 'AboutPage');
const AcademicsPage = lazyPage(() => import('./pages/public/Academics'), 'AcademicsPage');
const AdmissionsPage = lazyPage(() => import('./pages/public/Admissions'), 'AdmissionsPage');
const ContactPage = lazyPage(() => import('./pages/public/Contact'), 'ContactPage');
const ServicePage = lazyPage(() => import('./pages/public/Service'), 'ServicePage');
const BlogPage = lazyPage(() => import('./pages/public/Blog'), 'BlogPage');
const BlogPostPage = lazyPage(() => import('./pages/public/BlogPost'), 'BlogPostPage');
const CalendarPage = lazyPage(() => import('./pages/public/Calendar'), 'CalendarPage');
const ParentsPage = lazyPage(() => import('./pages/public/Parents'), 'ParentsPage');
const AlumniPage = lazyPage(() => import('./pages/public/Alumni'), 'AlumniPage');
const FaqPage = lazyPage(() => import('./pages/public/Faq'), 'FaqPage');
const PostsPage = lazyPage(() => import('./pages/public/PostsPage'), 'PostsPage');
const StaffDashboard = lazyPage(() => import('./pages/StaffDashboard'), 'StaffDashboard');
const TeacherDashboard = lazyPage(() => import('./pages/TeacherDashboard'), 'TeacherDashboard');
const GradeSheetPage = lazyPage(() => import('./pages/GradeSheetPage'), 'GradeSheetPage');
const AttendancePage = lazyPage(() => import('./pages/AttendancePage'), 'AttendancePage');
const SheetsQueuePage = lazyPage(() => import('./pages/SheetsQueuePage'), 'SheetsQueuePage');
const AnnouncementsPage = lazyPage(() => import('./pages/AnnouncementsPage'), 'AnnouncementsPage');
const FamilyDashboard = lazyPage(() => import('./pages/FamilyDashboard'), 'FamilyDashboard');
const AdminDashboard = lazyPage(() => import('./pages/AdminDashboard'), 'AdminDashboard');
const AdmitStudentPage = lazyPage(() => import('./pages/AdmitStudentPage'), 'AdmitStudentPage');
const JoinRequestsPage = lazyPage(() => import('./pages/JoinRequestsPage'), 'JoinRequestsPage');
const MessagesPage = lazyPage(() => import('./pages/MessagesPage'), 'MessagesPage');
const WebsiteContentPage = lazyPage(() => import('./pages/WebsiteContentPage'), 'WebsiteContentPage');
const ClassesOfficePage = lazyPage(() => import('./pages/ClassesOfficePage'), 'ClassesOfficePage');
const PersonHistoryPage = lazyPage(() => import('./pages/PersonHistoryPage'), 'PersonHistoryPage');
const MemorialsPage = lazyPage(() => import('./pages/MemorialsPage'), 'MemorialsPage');
const AdminPostsPage = lazyPage(() => import('./pages/AdminPostsPage'), 'AdminPostsPage');
const NotFoundPage = lazyPage(() => import('./pages/NotFoundPage'), 'NotFoundPage');

function LocaleRoot({ children }: { children: ReactNode }) {
  useLocaleStore((s) => s.locale);
  return children;
}

function Boot() {
  const t = useT();
  const hydrate = useAuthStore((s) => s.hydrate);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    void hydrate().finally(() => setReady(true));
  }, [hydrate]);

  if (!ready) {
    return <ScreenLoader label={t('boot.session')} />;
  }

  return (
    <Suspense fallback={<ScreenLoader label={t('boot.session')} />}>
      <Outlet />
    </Suspense>
  );
}

function GuestOnly() {
  const user = useAuthStore((s) => s.user);
  if (user) return <Navigate to={homePath(user.role)} replace />;
  return <Outlet />;
}

export default function App() {
  return (
    <LocaleRoot>
    <Routes>
      <Route element={<Boot />}>
        <Route element={<ProtectedRoute />}>
          <Route element={<StaffLayout />}>
            <Route element={<RoleGate allow={['DIRECTOR']} />}>
              <Route path="/admin/dashboard" element={<StaffDashboard />} />
            </Route>
            <Route element={<RoleGate allow={['TEACHER']} />}>
              <Route path="/admin/teaching" element={<TeacherDashboard />} />
              <Route path="/admin/teaching/sheets/:courseId" element={<GradeSheetPage />} />
              <Route path="/admin/teaching/attendance" element={<AttendancePage />} />
              <Route path="/admin/teaching/attendance/:courseId" element={<AttendancePage />} />
            </Route>
            <Route element={<RoleGate allow={['DIRECTOR', 'IT_ADMIN']} />}>
              <Route path="/admin/website" element={<WebsiteContentPage />} />
              <Route path="/admin/classes" element={<ClassesOfficePage />} />
            </Route>
            <Route element={<RoleGate allow={['DIRECTOR']} />}>
              <Route path="/admin/sheets" element={<SheetsQueuePage />} />
            </Route>
            <Route element={<RoleGate allow={['DIRECTOR', 'IT_ADMIN', 'MANAGER']} />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/people/:id/history" element={<PersonHistoryPage />} />
              <Route path="/admin/admissions" element={<AdmitStudentPage />} />
              <Route path="/admin/join-requests" element={<JoinRequestsPage />} />
              <Route path="/admin/messages" element={<MessagesPage />} />
              {/* <Route path="/admin/tuition" element={<TuitionOfficePage />} /> */}
              <Route path="/admin/announcements" element={<AnnouncementsPage />} />
            </Route>
            <Route element={<RoleGate allow={['DIRECTOR', 'IT_ADMIN', 'MANAGER', 'TEACHER']} />}>
              <Route path="/admin/memorials" element={<MemorialsPage />} />
              <Route path="/admin/challenges" element={<AdminPostsPage />} />
            </Route>
          </Route>
        </Route>

        <Route element={<WebsiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/academics" element={<AcademicsPage />} />
          <Route path="/admissions" element={<AdmissionsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/service" element={<ServicePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/posts" element={<PostsPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/parents" element={<ParentsPage />} />
          <Route path="/alumni" element={<AlumniPage />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<RoleGate allow={['PARENT', 'STUDENT']} />}>
              <Route path="/portal/dashboard" element={<FamilyDashboard />} />
              {/* <Route path="/portal/pay/return" element={<PayTuitionPage />} /> */}
              {/* <Route path="/portal/pay" element={<PayTuitionPage />} /> */}
            </Route>
          </Route>
        </Route>

        <Route element={<GuestOnly />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>

        <Route path="/director" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/admin/admit" element={<Navigate to="/admin/admissions" replace />} />
        <Route path="/teacher" element={<Navigate to="/admin/teaching" replace />} />
        <Route path="/parent" element={<Navigate to="/portal/dashboard" replace />} />
        {/* <Route path="/parent/pay" element={<Navigate to="/portal/pay" replace />} /> */}
        <Route path="/student" element={<Navigate to="/portal/dashboard" replace />} />
        <Route path="/portal/student" element={<Navigate to="/portal/dashboard" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
    </LocaleRoot>
  );
}
