import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowDownLeft,
  ArrowUpRight,
  ChevronRight,
  Plus,
  Scale,
  Wallet as WalletIcon,
} from "lucide-react";
import { useMemo, useState } from "react";
import { BudgetBar } from "../components/BudgetBar";
import { TransactionForm } from "../components/TransactionForm";
import {
  useBudgets,
  useCategories,
  useTransactionsCurrentMonth,
  useWallets,
} from "../lib/backend";
import { useStore } from "../lib/store";
import { formatCurrency, formatShortDate, getCurrentMonth } from "../lib/utils";
import type { Transaction, Wallet } from "../types";

// ── Total Balance Card ──────────────────────────────────────────────────────

function TotalBalanceCard({
  wallets,
  loading,
  currencySymbol,
}: {
  wallets: Wallet[];
  loading: boolean;
  currencySymbol: string;
}) {
  const total = wallets.reduce((sum, w) => sum + w.currentBalance, 0n);

  return (
    <Card
      className="relative overflow-hidden border-border bg-card shadow-elevated"
      data-ocid="total-balance-card"
    >
      {/* Decorative gradient blob */}
      <div className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
      <CardContent className="pt-5 pb-5 px-5">
        <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-1">
          Total Balance
        </p>
        {loading ? (
          <Skeleton className="h-12 w-56 mt-1" />
        ) : (
          <p className="text-4xl font-display font-semibold text-foreground tabular-nums leading-tight">
            {formatCurrency(total, currencySymbol)}
          </p>
        )}
        <p className="text-xs text-muted-foreground mt-2">
          Across {wallets.length} wallet{wallets.length !== 1 ? "s" : ""}
        </p>
      </CardContent>
    </Card>
  );
}

// ── Month Summary Row ────────────────────────────────────────────────────────

function MonthSummary({
  transactions,
  loading,
  currencySymbol,
}: {
  transactions: Transaction[];
  loading: boolean;
  currencySymbol: string;
}) {
  const { income, expense, net } = useMemo(() => {
    let income = 0n;
    let expense = 0n;
    for (const tx of transactions) {
      if (tx.transactionType === "income") income += tx.amount;
      else expense += tx.amount;
    }
    return { income, expense, net: income - expense };
  }, [transactions]);

  const stats = [
    {
      label: "Income",
      value: income,
      icon: ArrowUpRight,
      colorClass: "text-emerald-400",
      bgClass: "bg-emerald-500/10",
      sign: "+",
    },
    {
      label: "Expense",
      value: expense,
      icon: ArrowDownLeft,
      colorClass: "text-rose-400",
      bgClass: "bg-rose-500/10",
      sign: "−",
    },
    {
      label: "Net",
      value: net < 0n ? -net : net,
      icon: Scale,
      colorClass: net >= 0n ? "text-primary" : "text-rose-400",
      bgClass: net >= 0n ? "bg-primary/10" : "bg-rose-500/10",
      sign: net >= 0n ? "+" : "−",
    },
  ];

  return (
    <div
      className="grid grid-cols-3 gap-2"
      data-ocid="month-summary-row"
      aria-label="Month summary"
    >
      {stats.map(({ label, value, icon: Icon, colorClass, bgClass, sign }) => (
        <Card key={label} className="border-border bg-card">
          <CardContent className="p-3 flex flex-col gap-1">
            <div
              className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0",
                bgClass,
              )}
            >
              <Icon className={cn("w-4 h-4", colorClass)} />
            </div>
            <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground mt-0.5">
              {label}
            </p>
            {loading ? (
              <Skeleton className="h-5 w-20" />
            ) : (
              <p
                className={cn(
                  "text-sm font-mono font-semibold tabular-nums leading-tight",
                  colorClass,
                )}
              >
                {sign}
                {formatCurrency(value, currencySymbol)}
              </p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// ── Wallet Card ──────────────────────────────────────────────────────────────

function WalletCard({
  wallet,
  currencySymbol,
  onClick,
}: {
  wallet: Wallet;
  currencySymbol: string;
  onClick: () => void;
}) {
  const walletTypeLabel: Record<string, string> = {
    cash: "Cash",
    bank: "Bank",
    card: "Card",
    savings: "Savings",
    investment: "Investment",
    other: "Other",
  };

  const dotColor = wallet.color ?? "#6b7280";

  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid={`wallet-card-${String(wallet.id)}`}
      className="flex-shrink-0 w-44 rounded-xl border border-border bg-card p-4 text-left transition-smooth hover:border-primary/40 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="flex items-center gap-2 mb-3">
        <span
          className="w-3 h-3 rounded-full flex-shrink-0"
          style={{ backgroundColor: dotColor }}
        />
        <span className="text-xs text-muted-foreground font-medium truncate">
          {walletTypeLabel[wallet.walletType] ?? wallet.walletType}
        </span>
      </div>
      <p className="text-sm font-medium text-foreground truncate mb-1">
        {wallet.name}
      </p>
      <p className="text-base font-mono font-semibold tabular-nums text-foreground">
        {formatCurrency(wallet.currentBalance, currencySymbol)}
      </p>
    </button>
  );
}

// ── Wallet Row ───────────────────────────────────────────────────────────────

function WalletRow({
  wallets,
  loading,
  currencySymbol,
  onNavigate,
}: {
  wallets: Wallet[];
  loading: boolean;
  currencySymbol: string;
  onNavigate: (id: bigint) => void;
}) {
  if (loading) {
    return (
      <div className="flex gap-3 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-none">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="flex-shrink-0 w-44 h-28 rounded-xl" />
        ))}
      </div>
    );
  }

  if (wallets.length === 0) {
    return (
      <div
        className="flex flex-col items-center gap-2 py-6 text-center"
        data-ocid="no-wallets-empty"
      >
        <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
          <WalletIcon className="w-6 h-6 text-muted-foreground" />
        </div>
        <p className="text-sm text-muted-foreground">No wallets yet</p>
        <p className="text-xs text-muted-foreground/70">
          Go to Wallets to create your first account
        </p>
      </div>
    );
  }

  return (
    <ul
      className="flex gap-3 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-none list-none"
      data-ocid="wallet-scroll-row"
      aria-label="Wallets"
    >
      {wallets.map((w) => (
        <li key={String(w.id)}>
          <WalletCard
            wallet={w}
            currencySymbol={currencySymbol}
            onClick={() => onNavigate(w.id)}
          />
        </li>
      ))}
    </ul>
  );
}

// ── Budget Section ───────────────────────────────────────────────────────────

function BudgetSection({
  budgets,
  categories,
  loading,
  currencySymbol,
}: {
  budgets: ReturnType<typeof useBudgets>["data"];
  categories: ReturnType<typeof useCategories>["data"];
  loading: boolean;
  currencySymbol: string;
}) {
  const top3 = useMemo(() => {
    if (!budgets) return [];
    return budgets.filter((b) => b.categoryId !== undefined).slice(0, 3);
  }, [budgets]);

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-14 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  if (top3.length === 0) {
    return (
      <p
        className="text-sm text-muted-foreground text-center py-4"
        data-ocid="no-budgets-empty"
      >
        No budgets set for this month
      </p>
    );
  }

  return (
    <div className="space-y-4" data-ocid="budget-progress-section">
      {top3.map((budget) => {
        const cat = categories?.find((c) => c.id === budget.categoryId);
        return (
          <BudgetBar
            key={String(budget.id)}
            label={cat?.name ?? "Budget"}
            spent={budget.spent}
            limit={budget.monthlyLimit}
            currencySymbol={currencySymbol}
            showIcon={cat?.icon ?? undefined}
          />
        );
      })}
    </div>
  );
}

// ── Transaction Row ──────────────────────────────────────────────────────────

function TransactionRow({
  tx,
  categoryName,
  categoryColor,
  categoryIcon,
  walletName,
  currencySymbol,
  onClick,
}: {
  tx: Transaction;
  categoryName: string;
  categoryColor: string;
  categoryIcon?: string;
  walletName: string;
  currencySymbol: string;
  onClick: () => void;
}) {
  const isIncome = tx.transactionType === "income";

  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid={`tx-row-${String(tx.id)}`}
      className="w-full flex items-center gap-3 py-3 px-0 text-left transition-colors duration-150 hover:bg-muted/30 rounded-lg px-2 -mx-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {/* Category color dot / icon */}
      <span
        className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-base"
        style={{
          backgroundColor: `${categoryColor}22`,
          borderColor: `${categoryColor}44`,
          borderWidth: 1,
        }}
        aria-hidden="true"
      >
        {categoryIcon ?? (
          <span
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: categoryColor }}
          />
        )}
      </span>

      {/* Meta */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">
          {categoryName}
        </p>
        <p className="text-xs text-muted-foreground truncate">
          {walletName} · {formatShortDate(tx.date)}
        </p>
      </div>

      {/* Amount */}
      <span
        className={cn(
          "flex-shrink-0 text-sm font-mono font-semibold tabular-nums",
          isIncome ? "text-emerald-400" : "text-rose-400",
        )}
      >
        {isIncome ? "+" : "−"}
        {formatCurrency(tx.amount, currencySymbol)}
      </span>
    </button>
  );
}

// ── Recent Transactions ──────────────────────────────────────────────────────

function RecentTransactions({
  transactions,
  wallets,
  categories,
  loading,
  currencySymbol,
  onEdit,
}: {
  transactions: Transaction[];
  wallets: Wallet[];
  categories: ReturnType<typeof useCategories>["data"];
  loading: boolean;
  currencySymbol: string;
  onEdit: (tx: Transaction) => void;
}) {
  const recent = useMemo(
    () =>
      [...transactions].sort((a, b) => Number(b.date - a.date)).slice(0, 10),
    [transactions],
  );

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex items-center gap-3">
            <Skeleton className="w-9 h-9 rounded-full flex-shrink-0" />
            <div className="flex-1 space-y-1.5">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-24" />
            </div>
            <Skeleton className="h-4 w-16 flex-shrink-0" />
          </div>
        ))}
      </div>
    );
  }

  if (recent.length === 0) {
    return (
      <div
        className="flex flex-col items-center gap-2 py-8 text-center"
        data-ocid="no-transactions-empty"
      >
        <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
          <ArrowDownLeft className="w-6 h-6 text-muted-foreground" />
        </div>
        <p className="text-sm font-medium text-foreground">
          No transactions yet
        </p>
        <p className="text-xs text-muted-foreground/70">
          Tap + to record your first transaction
        </p>
      </div>
    );
  }

  return (
    <div
      className="divide-y divide-border"
      data-ocid="recent-transactions-list"
    >
      {recent.map((tx) => {
        const cat = categories?.find((c) => c.id === tx.categoryId);
        const wallet = wallets.find((w) => w.id === tx.walletId);
        return (
          <TransactionRow
            key={String(tx.id)}
            tx={tx}
            categoryName={cat?.name ?? "Unknown"}
            categoryColor={cat?.color ?? "#6b7280"}
            categoryIcon={cat?.icon}
            walletName={wallet?.name ?? "Unknown"}
            currencySymbol={currencySymbol}
            onClick={() => onEdit(tx)}
          />
        );
      })}
    </div>
  );
}

// ── Section Header ───────────────────────────────────────────────────────────

function SectionHeader({
  title,
  linkLabel,
  linkHref,
}: {
  title: string;
  linkLabel?: string;
  linkHref?: string;
}) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h2 className="text-sm font-semibold font-display text-foreground uppercase tracking-wide">
        {title}
      </h2>
      {linkLabel && linkHref && (
        <Link
          to={linkHref as "/"}
          className="flex items-center gap-0.5 text-xs text-primary transition-colors duration-150 hover:text-primary/80"
          data-ocid={`section-link-${title.toLowerCase().replace(/\s+/g, "-")}`}
        >
          {linkLabel}
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      )}
    </div>
  );
}

// ── Dashboard Page ───────────────────────────────────────────────────────────

export default function DashboardPage() {
  const { currencySymbol } = useStore();
  const currentMonth = getCurrentMonth();
  const navigate = useNavigate();

  const { data: wallets = [], isLoading: walletsLoading } = useWallets();
  const { data: transactions = [], isLoading: txLoading } =
    useTransactionsCurrentMonth();
  const { data: budgets, isLoading: budgetsLoading } = useBudgets(currentMonth);
  const { data: categories, isLoading: catsLoading } = useCategories();

  const [formOpen, setFormOpen] = useState(false);
  const [editTx, setEditTx] = useState<Transaction | undefined>(undefined);

  function openCreate() {
    setEditTx(undefined);
    setFormOpen(true);
  }

  function openEdit(tx: Transaction) {
    setEditTx(tx);
    setFormOpen(true);
  }

  function handleFormOpenChange(open: boolean) {
    setFormOpen(open);
    if (!open) setEditTx(undefined);
  }

  const now = new Date();
  const monthLabel = now.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="pb-24 min-h-screen bg-background">
      {/* Page header */}
      <div className="px-4 pt-5 pb-2 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-display font-semibold text-foreground">
            Dashboard
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">{monthLabel}</p>
        </div>
        <Badge
          variant="secondary"
          className="text-xs font-medium"
          data-ocid="dashboard-month-badge"
        >
          {currentMonth}
        </Badge>
      </div>

      <div className="px-4 space-y-6 mt-2">
        {/* Total Balance */}
        <TotalBalanceCard
          wallets={wallets}
          loading={walletsLoading}
          currencySymbol={currencySymbol}
        />

        {/* Month Summary */}
        <section aria-labelledby="month-summary-title">
          <h2 id="month-summary-title" className="sr-only">
            Month Summary
          </h2>
          <MonthSummary
            transactions={transactions}
            loading={txLoading}
            currencySymbol={currencySymbol}
          />
        </section>

        {/* Wallets */}
        <section aria-labelledby="wallets-section-title">
          <SectionHeader title="Wallets" linkLabel="All" linkHref="/wallets" />
          <WalletRow
            wallets={wallets}
            loading={walletsLoading}
            currencySymbol={currencySymbol}
            onNavigate={(id) => {
              navigate({ to: "/wallets/$id", params: { id: String(id) } });
            }}
          />
        </section>

        {/* Budget Progress */}
        <section aria-labelledby="budget-section-title">
          <SectionHeader title="Budget" linkLabel="Manage" linkHref="/budget" />
          <Card className="border-border bg-card">
            <CardContent className="p-4">
              <BudgetSection
                budgets={budgets}
                categories={categories}
                loading={budgetsLoading || catsLoading}
                currencySymbol={currencySymbol}
              />
            </CardContent>
          </Card>
        </section>

        {/* Recent Transactions */}
        <section aria-labelledby="transactions-section-title">
          <SectionHeader title="Recent" linkLabel="All" linkHref="/wallets" />
          <Card className="border-border bg-card">
            <CardContent className="p-4">
              <RecentTransactions
                transactions={transactions}
                wallets={wallets}
                categories={categories}
                loading={txLoading || catsLoading}
                currencySymbol={currencySymbol}
                onEdit={openEdit}
              />
            </CardContent>
          </Card>
        </section>
      </div>

      {/* Floating Action Button */}
      <button
        type="button"
        onClick={openCreate}
        data-ocid="fab-add-transaction"
        aria-label="Add transaction"
        className={cn(
          "fixed bottom-20 right-4 z-40",
          "w-14 h-14 rounded-full",
          "bg-primary text-primary-foreground",
          "flex items-center justify-center",
          "shadow-elevated transition-smooth",
          "hover:scale-105 active:scale-95",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        )}
      >
        <Plus className="w-6 h-6" strokeWidth={2.5} />
      </button>

      {/* Transaction Form Modal */}
      <TransactionForm
        open={formOpen}
        onOpenChange={handleFormOpenChange}
        editTransaction={editTx}
      />
    </div>
  );
}
