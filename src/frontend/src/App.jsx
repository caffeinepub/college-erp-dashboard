import { Toaster } from "@/components/ui/sonner";
import {
  Navigate,
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { DashboardLayout } from "./components/layout/DashboardLayout";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";

import { AnnouncementsPage } from "./pages/AnnouncementsPage";
import { AttendancePage } from "./pages/AttendancePage";
import { CoursesPage } from "./pages/CoursesPage";
import { DashboardHome } from "./pages/DashboardHome";
import { ExaminationsPage } from "./pages/ExaminationsPage";
import { FacultyPage } from "./pages/FacultyPage";
import { FeesPage } from "./pages/FeesPage";
import { LibraryPage } from "./pages/LibraryPage";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { StudentsPage } from "./pages/StudentsPage";

function getStoredUser() {
  try {
    const s = localStorage.getItem("erp-user");
    return s ? JSON.parse(s) : null;
  } catch {
    return null;
  }
}

/* ─── Root ─── */
const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

/* ─── Index redirect ─── */
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => {
    const user = getStoredUser();
    if (user) return <Navigate to="/dashboard" />;
    return <Navigate to="/login" />;
  },
});

/* ─── Login ─── */
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
});

/* ─── Register ─── */
const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/register",
  component: RegisterPage,
});

/* ─── Dashboard layout ─── */
const dashboardLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: DashboardLayout,
  beforeLoad: () => {
    const user = getStoredUser();
    if (!user) {
      throw redirect({ to: "/login" });
    }
  },
});

/* ─── Dashboard sub-routes ─── */
const dashboardIndexRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/",
  component: DashboardHome,
});

const studentsRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/students",
  component: StudentsPage,
});

const facultyRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/faculty",
  component: FacultyPage,
});

const coursesRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/courses",
  component: CoursesPage,
});

const attendanceRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/attendance",
  component: AttendancePage,
});

const feesRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/fees",
  component: FeesPage,
});

const examinationsRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/examinations",
  component: ExaminationsPage,
});

const libraryRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/library",
  component: LibraryPage,
});

const announcementsRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/announcements",
  component: AnnouncementsPage,
});

/* ─── Route tree ─── */
const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  registerRoute,
  dashboardLayoutRoute.addChildren([
    dashboardIndexRoute,
    studentsRoute,
    facultyRoute,
    coursesRoute,
    attendanceRoute,
    feesRoute,
    examinationsRoute,
    libraryRoute,
    announcementsRoute,
  ]),
]);

const router = createRouter({ routeTree });

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <RouterProvider router={router} />
        <Toaster position="top-right" richColors />
      </AuthProvider>
    </ThemeProvider>
  );
}
