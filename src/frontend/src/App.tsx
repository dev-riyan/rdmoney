import { Skeleton } from "@/components/ui/skeleton";
import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  useNavigate,
} from "@tanstack/react-router";
import { Suspense, lazy, useEffect } from "react";
import { useTheme } from "./hooks/useTheme";
import { usePreferences } from "./lib/backend";

const Layout = lazy(() => import("./components/Layout"));
const OnboardingPage = lazy(() => import("./pages/OnboardingPage"));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const WalletsPage = lazy(() => import("./pages/WalletsPage"));
const WalletDetailPage = lazy(() => import("./pages/WalletDetailPage"));
const CategoriesPage = lazy(() => import("./pages/CategoriesPage"));
const BudgetPage = lazy(() => import("./pages/BudgetPage"));
const AnalyticsPage = lazy(() => import("./pages/AnalyticsPage"));
const SettingsPage = lazy(() => import("./pages/SettingsPage"));

function PageLoader() {
  return (
    <div className="flex flex-col gap-4 p-6">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-32 w-full" />
      <Skeleton className="h-32 w-full" />
    </div>
  );
}

/** Guard: redirects to /onboarding if prefs are loaded and onboarding is not complete */
function RequireOnboarding({ children }: { children: React.ReactNode }) {
  const { data: prefs, isFetched } = usePreferences();
  const navigate = useNavigate();

  useEffect(() => {
    if (isFetched && prefs && !prefs.onboardingComplete) {
      navigate({ to: "/onboarding" });
    }
  }, [isFetched, prefs, navigate]);

  return <>{children}</>;
}

const rootRoute = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  useTheme();
  return (
    <Suspense fallback={<PageLoader />}>
      <Layout />
    </Suspense>
  );
}

const onboardingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/onboarding",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <OnboardingPage />
    </Suspense>
  ),
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <RequireOnboarding>
      <Suspense fallback={<PageLoader />}>
        <DashboardPage />
      </Suspense>
    </RequireOnboarding>
  ),
});

const walletsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/wallets",
  component: () => (
    <RequireOnboarding>
      <Suspense fallback={<PageLoader />}>
        <WalletsPage />
      </Suspense>
    </RequireOnboarding>
  ),
});

const walletDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/wallets/$id",
  component: () => (
    <RequireOnboarding>
      <Suspense fallback={<PageLoader />}>
        <WalletDetailPage />
      </Suspense>
    </RequireOnboarding>
  ),
});

const categoriesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/categories",
  component: () => (
    <RequireOnboarding>
      <Suspense fallback={<PageLoader />}>
        <CategoriesPage />
      </Suspense>
    </RequireOnboarding>
  ),
});

const budgetRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/budget",
  component: () => (
    <RequireOnboarding>
      <Suspense fallback={<PageLoader />}>
        <BudgetPage />
      </Suspense>
    </RequireOnboarding>
  ),
});

const analyticsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/analytics",
  component: () => (
    <RequireOnboarding>
      <Suspense fallback={<PageLoader />}>
        <AnalyticsPage />
      </Suspense>
    </RequireOnboarding>
  ),
});

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  component: () => (
    <RequireOnboarding>
      <Suspense fallback={<PageLoader />}>
        <SettingsPage />
      </Suspense>
    </RequireOnboarding>
  ),
});

const routeTree = rootRoute.addChildren([
  onboardingRoute,
  dashboardRoute,
  walletsRoute,
  walletDetailRoute,
  categoriesRoute,
  budgetRoute,
  analyticsRoute,
  settingsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
