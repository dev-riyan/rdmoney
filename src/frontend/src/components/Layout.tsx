import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";
import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  LayoutDashboard,
  Settings,
  Tag,
  Target,
  Wallet,
} from "lucide-react";

const NAV_TABS = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/wallets", label: "Wallets", icon: Wallet },
  { to: "/categories", label: "Categories", icon: Tag },
  { to: "/budget", label: "Budget", icon: Target },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
] as const;

export default function Layout() {
  const { location } = useRouterState();
  const pathname = location.pathname;
  const hideNav = pathname === "/onboarding";

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      {!hideNav && (
        <header className="sticky top-0 z-50 bg-card border-b border-border shadow-subtle">
          <div className="flex items-center justify-between px-4 h-14 max-w-2xl mx-auto w-full">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
                <Wallet className="w-3.5 h-3.5 text-primary" />
              </div>
              <span className="font-display font-semibold text-base text-foreground tracking-tight">
                RDMoney Pro
              </span>
            </div>
            <Link
              to="/settings"
              data-ocid="settings-nav-btn"
              aria-label="Settings"
              className={cn(
                "p-2 rounded-md transition-colors duration-150",
                pathname === "/settings"
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted",
              )}
            >
              <Settings className="w-5 h-5" />
            </Link>
          </div>
        </header>
      )}

      {/* Main content */}
      <main
        className={cn("flex-1 max-w-2xl mx-auto w-full", !hideNav && "pb-20")}
      >
        <Outlet />
      </main>

      {/* Bottom tab navigation */}
      {!hideNav && (
        <nav
          className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border shadow-elevated"
          aria-label="Main navigation"
          data-ocid="bottom-nav"
        >
          <div className="flex max-w-2xl mx-auto">
            {NAV_TABS.map(({ to, label, icon: Icon }) => {
              const isActive =
                to === "/" ? pathname === "/" : pathname.startsWith(to);
              return (
                <Link
                  key={to}
                  to={to}
                  data-ocid={`nav-tab-${label.toLowerCase()}`}
                  className={cn(
                    "flex-1 flex flex-col items-center justify-center gap-0.5 py-2.5 transition-colors duration-150 min-h-[56px]",
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  <Icon
                    className={cn(
                      "w-5 h-5 transition-transform duration-150",
                      isActive && "scale-110",
                    )}
                  />
                  <span className="text-[10px] font-medium leading-tight">
                    {label}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}

      <Toaster position="top-center" richColors />
    </div>
  );
}
