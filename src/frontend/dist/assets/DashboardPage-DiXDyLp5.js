import { b as useStore, g as getCurrentMonth, a as useNavigate, d as useWallets, e as useTransactionsCurrentMonth, f as useBudgets, h as useCategories, r as reactExports, j as jsxRuntimeExports, c as cn, S as Skeleton, i as formatCurrency, L as Link, k as formatShortDate } from "./index-FC8DzDuK.js";
import { B as Badge, P as Plus } from "./dialog-j2KAsR09.js";
import { C as Card, a as CardContent } from "./card-Dj_1HRFO.js";
import { B as BudgetBar } from "./BudgetBar-DTqJfaNi.js";
import { T as TransactionForm } from "./TransactionForm-BzNknfCH.js";
import { c as createLucideIcon } from "./createLucideIcon-BCopO4hW.js";
import { C as ChevronRight } from "./chevron-right-Buja8DmL.js";
import { W as Wallet } from "./wallet-ClX1tU6P.js";
import "./index-CfgA0UZI.js";
import "./button-BDk4J-T8.js";
import "./index-BpZlBhzh.js";
import "./label-B5Ky7Mrw.js";
import "./mutations-CXRxdmzU.js";
import "./select-D0k0dIj4.js";
import "./index-DVi_BFFV.js";
import "./index.esm-8uEvqNxL.js";
import "./index-D7BOSH5k.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M17 7 7 17", key: "15tmo1" }],
  ["path", { d: "M17 17H7V7", key: "1org7z" }]
];
const ArrowDownLeft = createLucideIcon("arrow-down-left", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
];
const ArrowUpRight = createLucideIcon("arrow-up-right", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z", key: "7g6ntu" }],
  ["path", { d: "m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z", key: "ijws7r" }],
  ["path", { d: "M7 21h10", key: "1b0cd5" }],
  ["path", { d: "M12 3v18", key: "108xh3" }],
  ["path", { d: "M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2", key: "3gwbw2" }]
];
const Scale = createLucideIcon("scale", __iconNode);
function TotalBalanceCard({
  wallets,
  loading,
  currencySymbol
}) {
  const total = wallets.reduce((sum, w) => sum + w.currentBalance, 0n);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: "relative overflow-hidden border-border bg-card shadow-elevated",
      "data-ocid": "total-balance-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-5 pb-5 px-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium uppercase tracking-widest text-muted-foreground mb-1", children: "Total Balance" }),
          loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-56 mt-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-4xl font-display font-semibold text-foreground tabular-nums leading-tight", children: formatCurrency(total, currencySymbol) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-2", children: [
            "Across ",
            wallets.length,
            " wallet",
            wallets.length !== 1 ? "s" : ""
          ] })
        ] })
      ]
    }
  );
}
function MonthSummary({
  transactions,
  loading,
  currencySymbol
}) {
  const { income, expense, net } = reactExports.useMemo(() => {
    let income2 = 0n;
    let expense2 = 0n;
    for (const tx of transactions) {
      if (tx.transactionType === "income") income2 += tx.amount;
      else expense2 += tx.amount;
    }
    return { income: income2, expense: expense2, net: income2 - expense2 };
  }, [transactions]);
  const stats = [
    {
      label: "Income",
      value: income,
      icon: ArrowUpRight,
      colorClass: "text-emerald-400",
      bgClass: "bg-emerald-500/10",
      sign: "+"
    },
    {
      label: "Expense",
      value: expense,
      icon: ArrowDownLeft,
      colorClass: "text-rose-400",
      bgClass: "bg-rose-500/10",
      sign: "−"
    },
    {
      label: "Net",
      value: net < 0n ? -net : net,
      icon: Scale,
      colorClass: net >= 0n ? "text-primary" : "text-rose-400",
      bgClass: net >= 0n ? "bg-primary/10" : "bg-rose-500/10",
      sign: net >= 0n ? "+" : "−"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "grid grid-cols-3 gap-2",
      "data-ocid": "month-summary-row",
      "aria-label": "Month summary",
      children: stats.map(({ label, value, icon: Icon, colorClass, bgClass, sign }) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-3 flex flex-col gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0",
              bgClass
            ),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: cn("w-4 h-4", colorClass) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-medium uppercase tracking-wider text-muted-foreground mt-0.5", children: label }),
        loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-20" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "p",
          {
            className: cn(
              "text-sm font-mono font-semibold tabular-nums leading-tight",
              colorClass
            ),
            children: [
              sign,
              formatCurrency(value, currencySymbol)
            ]
          }
        )
      ] }) }, label))
    }
  );
}
function WalletCard({
  wallet,
  currencySymbol,
  onClick
}) {
  const walletTypeLabel = {
    cash: "Cash",
    bank: "Bank",
    card: "Card",
    savings: "Savings",
    investment: "Investment",
    other: "Other"
  };
  const dotColor = wallet.color ?? "#6b7280";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick,
      "data-ocid": `wallet-card-${String(wallet.id)}`,
      className: "flex-shrink-0 w-44 rounded-xl border border-border bg-card p-4 text-left transition-smooth hover:border-primary/40 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "w-3 h-3 rounded-full flex-shrink-0",
              style: { backgroundColor: dotColor }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium truncate", children: walletTypeLabel[wallet.walletType] ?? wallet.walletType })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate mb-1", children: wallet.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-mono font-semibold tabular-nums text-foreground", children: formatCurrency(wallet.currentBalance, currencySymbol) })
      ]
    }
  );
}
function WalletRow({
  wallets,
  loading,
  currencySymbol,
  onNavigate
}) {
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-none", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "flex-shrink-0 w-44 h-28 rounded-xl" }, i)) });
  }
  if (wallets.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center gap-2 py-6 text-center",
        "data-ocid": "no-wallets-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-6 h-6 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No wallets yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/70", children: "Go to Wallets to create your first account" })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "ul",
    {
      className: "flex gap-3 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-none list-none",
      "data-ocid": "wallet-scroll-row",
      "aria-label": "Wallets",
      children: wallets.map((w) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        WalletCard,
        {
          wallet: w,
          currencySymbol,
          onClick: () => onNavigate(w.id)
        }
      ) }, String(w.id)))
    }
  );
}
function BudgetSection({
  budgets,
  categories,
  loading,
  currencySymbol
}) {
  const top3 = reactExports.useMemo(() => {
    if (!budgets) return [];
    return budgets.filter((b) => b.categoryId !== void 0).slice(0, 3);
  }, [budgets]);
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-lg" }, i)) });
  }
  if (top3.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "p",
      {
        className: "text-sm text-muted-foreground text-center py-4",
        "data-ocid": "no-budgets-empty",
        children: "No budgets set for this month"
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "budget-progress-section", children: top3.map((budget) => {
    const cat = categories == null ? void 0 : categories.find((c) => c.id === budget.categoryId);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      BudgetBar,
      {
        label: (cat == null ? void 0 : cat.name) ?? "Budget",
        spent: budget.spent,
        limit: budget.monthlyLimit,
        currencySymbol,
        showIcon: (cat == null ? void 0 : cat.icon) ?? void 0
      },
      String(budget.id)
    );
  }) });
}
function TransactionRow({
  tx,
  categoryName,
  categoryColor,
  categoryIcon,
  walletName,
  currencySymbol,
  onClick
}) {
  const isIncome = tx.transactionType === "income";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick,
      "data-ocid": `tx-row-${String(tx.id)}`,
      className: "w-full flex items-center gap-3 py-3 px-0 text-left transition-colors duration-150 hover:bg-muted/30 rounded-lg px-2 -mx-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-base",
            style: {
              backgroundColor: `${categoryColor}22`,
              borderColor: `${categoryColor}44`,
              borderWidth: 1
            },
            "aria-hidden": "true",
            children: categoryIcon ?? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "w-3 h-3 rounded-full",
                style: { backgroundColor: categoryColor }
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: categoryName }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground truncate", children: [
            walletName,
            " · ",
            formatShortDate(tx.date)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: cn(
              "flex-shrink-0 text-sm font-mono font-semibold tabular-nums",
              isIncome ? "text-emerald-400" : "text-rose-400"
            ),
            children: [
              isIncome ? "+" : "−",
              formatCurrency(tx.amount, currencySymbol)
            ]
          }
        )
      ]
    }
  );
}
function RecentTransactions({
  transactions,
  wallets,
  categories,
  loading,
  currencySymbol,
  onEdit
}) {
  const recent = reactExports.useMemo(
    () => [...transactions].sort((a, b) => Number(b.date - a.date)).slice(0, 10),
    [transactions]
  );
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-9 h-9 rounded-full flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-24" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-16 flex-shrink-0" })
    ] }, i)) });
  }
  if (recent.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center gap-2 py-8 text-center",
        "data-ocid": "no-transactions-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDownLeft, { className: "w-6 h-6 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "No transactions yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/70", children: "Tap + to record your first transaction" })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "divide-y divide-border",
      "data-ocid": "recent-transactions-list",
      children: recent.map((tx) => {
        const cat = categories == null ? void 0 : categories.find((c) => c.id === tx.categoryId);
        const wallet = wallets.find((w) => w.id === tx.walletId);
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          TransactionRow,
          {
            tx,
            categoryName: (cat == null ? void 0 : cat.name) ?? "Unknown",
            categoryColor: (cat == null ? void 0 : cat.color) ?? "#6b7280",
            categoryIcon: cat == null ? void 0 : cat.icon,
            walletName: (wallet == null ? void 0 : wallet.name) ?? "Unknown",
            currencySymbol,
            onClick: () => onEdit(tx)
          },
          String(tx.id)
        );
      })
    }
  );
}
function SectionHeader({
  title,
  linkLabel,
  linkHref
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold font-display text-foreground uppercase tracking-wide", children: title }),
    linkLabel && linkHref && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: linkHref,
        className: "flex items-center gap-0.5 text-xs text-primary transition-colors duration-150 hover:text-primary/80",
        "data-ocid": `section-link-${title.toLowerCase().replace(/\s+/g, "-")}`,
        children: [
          linkLabel,
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5" })
        ]
      }
    )
  ] });
}
function DashboardPage() {
  const { currencySymbol } = useStore();
  const currentMonth = getCurrentMonth();
  const navigate = useNavigate();
  const { data: wallets = [], isLoading: walletsLoading } = useWallets();
  const { data: transactions = [], isLoading: txLoading } = useTransactionsCurrentMonth();
  const { data: budgets, isLoading: budgetsLoading } = useBudgets(currentMonth);
  const { data: categories, isLoading: catsLoading } = useCategories();
  const [formOpen, setFormOpen] = reactExports.useState(false);
  const [editTx, setEditTx] = reactExports.useState(void 0);
  function openCreate() {
    setEditTx(void 0);
    setFormOpen(true);
  }
  function openEdit(tx) {
    setEditTx(tx);
    setFormOpen(true);
  }
  function handleFormOpenChange(open) {
    setFormOpen(open);
    if (!open) setEditTx(void 0);
  }
  const now = /* @__PURE__ */ new Date();
  const monthLabel = now.toLocaleString("default", {
    month: "long",
    year: "numeric"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-24 min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-5 pb-2 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-semibold text-foreground", children: "Dashboard" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: monthLabel })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Badge,
        {
          variant: "secondary",
          className: "text-xs font-medium",
          "data-ocid": "dashboard-month-badge",
          children: currentMonth
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 space-y-6 mt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        TotalBalanceCard,
        {
          wallets,
          loading: walletsLoading,
          currencySymbol
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "aria-labelledby": "month-summary-title", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: "month-summary-title", className: "sr-only", children: "Month Summary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          MonthSummary,
          {
            transactions,
            loading: txLoading,
            currencySymbol
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "aria-labelledby": "wallets-section-title", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Wallets", linkLabel: "All", linkHref: "/wallets" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          WalletRow,
          {
            wallets,
            loading: walletsLoading,
            currencySymbol,
            onNavigate: (id) => {
              navigate({ to: "/wallets/$id", params: { id: String(id) } });
            }
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "aria-labelledby": "budget-section-title", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Budget", linkLabel: "Manage", linkHref: "/budget" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          BudgetSection,
          {
            budgets,
            categories,
            loading: budgetsLoading || catsLoading,
            currencySymbol
          }
        ) }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "aria-labelledby": "transactions-section-title", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Recent", linkLabel: "All", linkHref: "/wallets" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          RecentTransactions,
          {
            transactions,
            wallets,
            categories,
            loading: txLoading || catsLoading,
            currencySymbol,
            onEdit: openEdit
          }
        ) }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: openCreate,
        "data-ocid": "fab-add-transaction",
        "aria-label": "Add transaction",
        className: cn(
          "fixed bottom-20 right-4 z-40",
          "w-14 h-14 rounded-full",
          "bg-primary text-primary-foreground",
          "flex items-center justify-center",
          "shadow-elevated transition-smooth",
          "hover:scale-105 active:scale-95",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        ),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-6 h-6", strokeWidth: 2.5 })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      TransactionForm,
      {
        open: formOpen,
        onOpenChange: handleFormOpenChange,
        editTransaction: editTx
      }
    )
  ] });
}
export {
  DashboardPage as default
};
