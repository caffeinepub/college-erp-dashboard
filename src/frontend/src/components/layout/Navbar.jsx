import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter, useRouterState } from "@tanstack/react-router";
import {
  Bell,
  ChevronRight,
  LogOut,
  Menu,
  Moon,
  Settings,
  Sun,
  User,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";

const breadcrumbMap = {
  "/dashboard": ["Dashboard"],
  "/dashboard/students": ["Dashboard", "Students"],
  "/dashboard/faculty": ["Dashboard", "Faculty"],
  "/dashboard/courses": ["Dashboard", "Courses"],
  "/dashboard/attendance": ["Dashboard", "Attendance"],
  "/dashboard/fees": ["Dashboard", "Fees"],
  "/dashboard/examinations": ["Dashboard", "Examinations"],
  "/dashboard/library": ["Dashboard", "Library"],
  "/dashboard/announcements": ["Dashboard", "Announcements"],
};

export function Navbar({ onMobileMenuToggle }) {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const router = useRouter();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const crumbs = breadcrumbMap[currentPath] || ["Dashboard"];

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "U";

  function handleLogout() {
    logout();
    router.navigate({ to: "/login" });
  }

  return (
    <header className="h-16 flex items-center justify-between px-4 md:px-6 border-b border-border bg-background/95 backdrop-blur-sm sticky top-0 z-30">
      {/* Left */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={onMobileMenuToggle}
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </Button>

        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-sm"
        >
          {crumbs.map((crumb, i) => (
            <span key={crumb} className="flex items-center gap-1.5">
              {i > 0 && (
                <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
              )}
              <span
                className={
                  i === crumbs.length - 1
                    ? "font-semibold text-foreground"
                    : "text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
                }
                onClick={
                  i < crumbs.length - 1
                    ? () => router.navigate({ to: "/dashboard" })
                    : undefined
                }
                onKeyDown={
                  i < crumbs.length - 1
                    ? (e) =>
                        e.key === "Enter" &&
                        router.navigate({ to: "/dashboard" })
                    : undefined
                }
              >
                {crumb}
              </span>
            </span>
          ))}
        </nav>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full grad-teal" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="transition-transform duration-200 hover:rotate-12"
        >
          {theme === "dark" ? (
            <Sun className="w-5 h-5 transition-transform duration-500 rotate-0" />
          ) : (
            <Moon className="w-5 h-5 transition-transform duration-500 rotate-12" />
          )}
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.navigate({ to: "/dashboard" })}
          aria-label="Settings"
        >
          <Settings className="w-5 h-5" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-full
                border border-border bg-card hover:bg-accent transition-colors duration-200
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="User menu"
            >
              <Avatar className="w-7 h-7">
                <AvatarFallback className="grad-teal text-white text-xs font-bold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-semibold text-foreground leading-none">
                  {user?.name || "Admin"}
                </p>
                <p className="text-[10px] text-muted-foreground mt-0.5">
                  {user?.role || "Admin"}
                </p>
              </div>
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex items-center gap-2">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="grad-teal text-white text-xs font-bold">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-sm">
                    {user?.name || "Admin User"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {user?.email || "admin@college.edu"}
                  </p>
                </div>
              </div>
              <Badge variant="secondary" className="mt-2 text-xs">
                {user?.role || "Admin"}
              </Badge>
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              onClick={handleLogout}
              className="text-destructive focus:text-destructive focus:bg-destructive/10"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
