import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useRouter, useRouterState } from "@tanstack/react-router";
import {
  Bell,
  BookOpen,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Library,
  UserCheck,
  Users,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
  { icon: Users, label: "Students", path: "/dashboard/students" },
  { icon: UserCheck, label: "Faculty", path: "/dashboard/faculty" },
  { icon: BookOpen, label: "Courses", path: "/dashboard/courses" },
  { icon: CalendarCheck, label: "Attendance", path: "/dashboard/attendance" },
  { icon: CreditCard, label: "Fees", path: "/dashboard/fees" },
  { icon: FileText, label: "Examinations", path: "/dashboard/examinations" },
  { icon: Library, label: "Library", path: "/dashboard/library" },
  { icon: Bell, label: "Announcements", path: "/dashboard/announcements" },
];

function NavItem({ item, isCollapsed, isActive, onClick }) {
  const Icon = item.icon;

  const content = (
    <button
      type="button"
      onClick={onClick}
      className={`
        w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
        transition-all duration-200 group relative text-left
        ${
          isActive
            ? "text-sidebar-primary"
            : "text-sidebar-foreground/60 hover:text-sidebar-accent-foreground"
        }
      `}
      style={
        isActive
          ? {
              background: "oklch(0.72 0.18 200 / 0.1)",
              boxShadow: "inset 0 0 0 1px oklch(0.72 0.18 200 / 0.15)",
            }
          : undefined
      }
      onMouseEnter={(e) => {
        if (!isActive) {
          e.currentTarget.style.background = "oklch(0.72 0.18 200 / 0.06)";
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive) {
          e.currentTarget.style.background = "";
        }
      }}
    >
      {/* Active left pill */}
      {isActive && (
        <span
          className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full"
          style={{
            background:
              "linear-gradient(to bottom, oklch(0.72 0.18 200), oklch(0.6 0.17 190))",
            boxShadow: "0 0 8px oklch(0.72 0.18 200 / 0.5)",
          }}
        />
      )}
      <Icon
        className={`w-[18px] h-[18px] flex-shrink-0 transition-all duration-200
          ${isActive ? "text-sidebar-primary" : "text-sidebar-foreground/50 group-hover:text-sidebar-accent-foreground"}
        `}
        style={
          isActive
            ? { filter: "drop-shadow(0 0 4px oklch(0.72 0.18 200 / 0.5))" }
            : undefined
        }
      />
      {!isCollapsed && (
        <span
          className={`text-[13px] font-medium leading-none truncate transition-colors duration-200 ${isActive ? "font-semibold" : ""}`}
        >
          {item.label}
        </span>
      )}
    </button>
  );

  if (isCollapsed) {
    return (
      <Tooltip delayDuration={100}>
        <TooltipTrigger asChild>{content}</TooltipTrigger>
        <TooltipContent side="right" className="text-xs font-medium">
          {item.label}
        </TooltipContent>
      </Tooltip>
    );
  }

  return content;
}

export function Sidebar({ isCollapsed, setIsCollapsed }) {
  const router = useRouter();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const { user } = useAuth();

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "U";

  function navigate(path) {
    router.navigate({ to: path });
  }

  return (
    <TooltipProvider>
      <aside
        className={`
          flex flex-col bg-sidebar border-r border-sidebar-border
          transition-all duration-300 ease-in-out flex-shrink-0
          ${isCollapsed ? "w-16" : "w-60"}
          h-screen sticky top-0 overflow-hidden
        `}
      >
        {/* Logo */}
        <div
          className={`flex items-center h-16 border-b border-sidebar-border ${isCollapsed ? "justify-center px-3" : "gap-3 px-4"}`}
          style={{ borderBottomColor: "oklch(0.22 0.03 265)" }}
        >
          <div
            className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.62 0.17 190), oklch(0.52 0.18 220))",
              boxShadow: "0 0 12px oklch(0.62 0.17 200 / 0.4)",
            }}
          >
            <GraduationCap
              className="w-[15px] h-[15px] text-white"
              strokeWidth={2}
            />
          </div>
          {!isCollapsed && (
            <div className="overflow-hidden">
              <p className="text-[13px] font-bold font-display text-sidebar-foreground leading-none tracking-tight">
                ERP System
              </p>
              <p
                className="text-[10px] mt-0.5 font-medium"
                style={{ color: "oklch(0.72 0.18 200 / 0.6)" }}
              >
                College Management
              </p>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto overflow-x-hidden">
          {navItems.map((item) => (
            <NavItem
              key={item.path}
              item={item}
              isCollapsed={isCollapsed}
              isActive={
                item.path === "/dashboard"
                  ? currentPath === "/dashboard"
                  : currentPath.startsWith(item.path)
              }
              onClick={() => navigate(item.path)}
            />
          ))}
        </nav>

        {/* User section */}
        <div
          className={`border-t border-sidebar-border p-3 ${isCollapsed ? "flex justify-center" : ""}`}
        >
          {isCollapsed ? (
            <Tooltip delayDuration={100}>
              <TooltipTrigger asChild>
                <div className="cursor-pointer">
                  <Avatar className="w-8 h-8 ring-2 ring-sidebar-primary/30">
                    <AvatarFallback className="grad-teal text-white text-xs font-bold">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                </div>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p className="font-medium">{user?.name || "User"}</p>
                <p className="text-xs text-muted-foreground">
                  {user?.role || "Role"}
                </p>
              </TooltipContent>
            </Tooltip>
          ) : (
            <div className="flex items-center gap-3">
              <Avatar className="w-8 h-8 ring-2 ring-sidebar-primary/30">
                <AvatarFallback className="grad-teal text-white text-xs font-bold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-semibold text-sidebar-foreground truncate leading-none">
                  {user?.name || "Guest User"}
                </p>
                <Badge
                  variant="outline"
                  className="mt-1 text-[10px] h-4 px-1.5 border-sidebar-border text-sidebar-foreground/60"
                >
                  {user?.role || "Admin"}
                </Badge>
              </div>
            </div>
          )}
        </div>

        {/* Collapse toggle */}
        <div className="border-t border-sidebar-border p-2">
          <button
            type="button"
            onClick={() => setIsCollapsed((prev) => !prev)}
            className="w-full flex items-center justify-center p-2 rounded-lg
              text-sidebar-foreground/50 hover:text-sidebar-foreground
              hover:bg-sidebar-accent transition-colors duration-200"
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <div className="flex items-center gap-2 w-full">
                <ChevronLeft className="w-4 h-4" />
                <span className="text-xs">Collapse</span>
              </div>
            )}
          </button>
        </div>
      </aside>
    </TooltipProvider>
  );
}
