import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  AlertCircle,
  BookOpen,
  Calendar,
  CheckCircle,
  Clock,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import { Bell, CreditCard, FileText, Library } from "lucide-react";
import { ModuleCard } from "../components/shared/ModuleCard";
import { StatCard } from "../components/shared/StatCard";
import { useAuth } from "../context/AuthContext";

const stats = [
  {
    icon: Users,
    label: "Total Students",
    value: "1,248",
    trend: "+5.2%",
    trendUp: true,
    variant: "blue",
  },
  {
    icon: UserCheck,
    label: "Active Faculty",
    value: "87",
    trend: "+2.3%",
    trendUp: true,
    variant: "green",
  },
  {
    icon: BookOpen,
    label: "Courses Running",
    value: "142",
    trend: "+8.1%",
    trendUp: true,
    variant: "purple",
  },
  {
    icon: TrendingUp,
    label: "Attendance Rate",
    value: "94.2",
    trend: "-0.3%",
    trendUp: false,
    variant: "teal",
    suffix: "%",
  },
];

const modules = [
  {
    icon: Users,
    name: "Students",
    description: "Manage student profiles & records",
    path: "/dashboard/students",
    variant: "blue",
  },
  {
    icon: UserCheck,
    name: "Faculty",
    description: "View faculty information & schedules",
    path: "/dashboard/faculty",
    variant: "green",
  },
  {
    icon: BookOpen,
    name: "Courses",
    description: "Browse and manage course catalog",
    path: "/dashboard/courses",
    variant: "purple",
  },
  {
    icon: Calendar,
    name: "Attendance",
    description: "Track and mark student attendance",
    path: "/dashboard/attendance",
    variant: "teal",
  },
  {
    icon: CreditCard,
    name: "Fees",
    description: "Manage fees, payments & dues",
    path: "/dashboard/fees",
    variant: "orange",
  },
  {
    icon: FileText,
    name: "Examinations",
    description: "Exams schedule, results & reports",
    path: "/dashboard/examinations",
    variant: "blue",
  },
  {
    icon: Library,
    name: "Library",
    description: "Books catalog & borrowing system",
    path: "/dashboard/library",
    variant: "green",
  },
  {
    icon: Bell,
    name: "Announcements",
    description: "Campus news & important notices",
    path: "/dashboard/announcements",
    variant: "purple",
  },
];

const recentActivity = [
  {
    user: "Rahul Sharma",
    action: "submitted Assignment 3 for CS301",
    time: "2 min ago",
    role: "Student",
    status: "info",
  },
  {
    user: "Dr. Priya Nair",
    action: "marked attendance for Data Structures",
    time: "15 min ago",
    role: "Faculty",
    status: "success",
  },
  {
    user: "Admin",
    action: "added 12 new students to Semester 4",
    time: "1 hr ago",
    role: "Admin",
    status: "info",
  },
  {
    user: "Ananya Patel",
    action: "fee payment received ₹45,000",
    time: "2 hr ago",
    role: "Student",
    status: "success",
  },
  {
    user: "Dr. Kiran Kumar",
    action: "uploaded exam results for Math 201",
    time: "4 hr ago",
    role: "Faculty",
    status: "success",
  },
  {
    user: "Vikram Iyer",
    action: "library book overdue – 3 days",
    time: "5 hr ago",
    role: "Student",
    status: "warning",
  },
];

const events = [
  {
    title: "Mid-Semester Examinations",
    date: "Mar 5 – 12, 2026",
    badge: "Exam",
    color: "text-blue-500",
  },
  {
    title: "Faculty Development Program",
    date: "Mar 8, 2026",
    badge: "Event",
    color: "text-purple-500",
  },
  {
    title: "Fee Submission Deadline",
    date: "Mar 15, 2026",
    badge: "Deadline",
    color: "text-orange-500",
  },
  {
    title: "Annual Tech Symposium",
    date: "Mar 20, 2026",
    badge: "Event",
    color: "text-teal-500",
  },
  {
    title: "Graduation Ceremony",
    date: "Apr 10, 2026",
    badge: "Event",
    color: "text-green-500",
  },
];

const statusIcon = { success: CheckCircle, warning: AlertCircle, info: Clock };
const statusColor = {
  success: "text-green-500",
  warning: "text-orange-500",
  info: "text-blue-500",
};

export function DashboardHome() {
  const { user } = useAuth();
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="space-y-8">
      {/* Welcome banner */}
      <div
        className="relative overflow-hidden rounded-2xl border"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.17 0.04 265) 0%, oklch(0.14 0.05 230) 100%)",
          borderColor: "oklch(0.72 0.18 200 / 0.2)",
          boxShadow:
            "0 0 40px -12px oklch(0.62 0.17 200 / 0.3), 0 4px 24px -6px rgba(0,0,0,0.4)",
        }}
      >
        {/* Dot-grid texture */}
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle, oklch(0.72 0.18 200 / 0.08) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        {/* Corner glow */}
        <div
          className="absolute top-0 right-0 w-80 h-80 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at top right, oklch(0.62 0.17 200 / 0.12), transparent 60%)",
          }}
        />
        {/* Bottom gradient fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-12 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, oklch(0.14 0.025 265 / 0.4), transparent)",
          }}
        />

        <div className="relative p-6 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1">
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-1"
              style={{ color: "oklch(0.72 0.18 200 / 0.7)" }}
            >
              {greeting}
            </p>
            <h1 className="text-2xl font-extrabold font-display text-white leading-tight">
              {user?.name || "Welcome back"}{" "}
              <span
                style={{
                  filter: "drop-shadow(0 0 6px oklch(0.72 0.18 200 / 0.4))",
                }}
              >
                👋
              </span>
            </h1>
            <p className="text-sm text-white/50 mt-1.5">
              {new Date().toLocaleDateString("en-IN", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
          <Badge
            className="self-start sm:self-center text-xs font-semibold px-3 py-1 border-0"
            style={{
              background: "oklch(0.72 0.18 200 / 0.15)",
              color: "oklch(0.82 0.14 200)",
              border: "1px solid oklch(0.72 0.18 200 / 0.3)",
            }}
          >
            {user?.role || "Admin"}
          </Badge>
        </div>
      </div>

      {/* Stats grid */}
      <section>
        <h2 className="text-base font-semibold font-display text-foreground mb-4">
          Overview
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="stagger-in"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <StatCard {...s} />
            </div>
          ))}
        </div>
      </section>

      {/* Main 2-column grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Modules – 2 cols */}
        <section className="lg:col-span-2">
          <h2 className="text-base font-semibold font-display text-foreground mb-4">
            Quick Access
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            {modules.map((m, i) => (
              <ModuleCard key={m.name} {...m} index={i} />
            ))}
          </div>
        </section>

        {/* Upcoming events – 1 col */}
        <section>
          <h2 className="text-base font-semibold font-display text-foreground mb-4">
            Upcoming Events
          </h2>
          <div className="rounded-xl bg-card border border-border overflow-hidden shadow-card-dark">
            {events.map((ev, i) => (
              <div
                key={ev.title}
                className={`px-4 py-3.5 flex items-start gap-3 hover:bg-accent/50 transition-colors
                  ${i < events.length - 1 ? "border-b border-border" : ""}`}
              >
                <div
                  className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${ev.color.replace("text-", "bg-")}`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground leading-tight truncate">
                    {ev.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {ev.date}
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className={`text-[10px] h-5 px-1.5 flex-shrink-0 ${ev.color} border-current/30`}
                >
                  {ev.badge}
                </Badge>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Recent activity */}
      <section>
        <h2 className="text-base font-semibold font-display text-foreground mb-4">
          Recent Activity
        </h2>
        <div className="rounded-xl bg-card border border-border overflow-hidden shadow-card-dark">
          {recentActivity.map((act, i) => {
            const Icon = statusIcon[act.status] || Clock;
            const colorClass = statusColor[act.status] || "text-blue-500";
            const initials = act.user
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();

            return (
              <div
                key={act.user + act.time}
                className={`px-4 py-3.5 flex items-center gap-3 hover:bg-accent/50 transition-colors
                  ${i < recentActivity.length - 1 ? "border-b border-border" : ""}`}
              >
                <Avatar className="w-8 h-8 flex-shrink-0">
                  <AvatarFallback className="grad-teal text-white text-xs font-bold">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">
                    <span className="font-semibold">{act.user}</span>{" "}
                    <span className="text-muted-foreground">{act.action}</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                    <Icon className={`w-3 h-3 ${colorClass}`} />
                    {act.time}
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className="text-[10px] h-5 px-1.5 hidden sm:flex"
                >
                  {act.role}
                </Badge>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
