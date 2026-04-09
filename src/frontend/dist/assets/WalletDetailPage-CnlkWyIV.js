import { m as useParams, a as useNavigate, d as useWallets, n as useTransactions, l as usePreferences, b as useStore, r as reactExports, j as jsxRuntimeExports, i as formatCurrency, c as cn, S as Skeleton, o as formatDate, V as Variant_ok_hasTransactions, k as formatShortDate } from "./index-FC8DzDuK.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-JsDRRr7i.js";
import { B as Badge, P as Plus, D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-j2KAsR09.js";
import { B as Button } from "./button-BDk4J-T8.js";
import { L as Label, I as Input } from "./label-B5Ky7Mrw.js";
import { S as Separator } from "./separator-BSoYK1Ih.js";
import { u as ue } from "./index-D7BOSH5k.js";
import { T as TransactionForm } from "./TransactionForm-BzNknfCH.js";
import { b as useDeleteWallet, c as useDeleteTransaction, d as useUpdateWallet } from "./mutations-CXRxdmzU.js";
import { c as createLucideIcon } from "./createLucideIcon-BCopO4hW.js";
import { T as Trash2, C as ChevronLeft, A as AnimatePresence } from "./index-CokgaN6m.js";
import { C as ChevronRight } from "./chevron-right-Buja8DmL.js";
import { T as TrendingUp, a as TrendingDown } from "./trending-up-DdmIlJS0.js";
import { m as motion } from "./proxy-Dn3BoEpE.js";
import "./index-BpZlBhzh.js";
import "./index-CfgA0UZI.js";
import "./select-D0k0dIj4.js";
import "./index-DVi_BFFV.js";
import "./index.esm-8uEvqNxL.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const Pen = createLucideIcon("pen", __iconNode);
const WALLET_COLORS = [
  { label: "Emerald", value: "#22c55e" },
  { label: "Sky", value: "#0ea5e9" },
  { label: "Violet", value: "#8b5cf6" },
  { label: "Amber", value: "#f59e0b" },
  { label: "Rose", value: "#f43f5e" },
  { label: "Slate", value: "#64748b" }
];
const WALLET_TYPE_SUGGESTIONS = [
  "Cash",
  "Bank",
  "Card",
  "Savings",
  "Digital Wallet"
];
const WALLET_TYPE_ICONS = {
  cash: "💵",
  bank: "🏦",
  card: "💳",
  savings: "🏧",
  "digital wallet": "📱",
  other: "👛"
};
function getWalletIcon(type) {
  return WALLET_TYPE_ICONS[type.toLowerCase()] ?? "👛";
}
function getMonthRange(year, month) {
  const from = new Date(year, month, 1);
  const to = new Date(year, month + 1, 0, 23, 59, 59, 999);
  return {
    from: BigInt(from.getTime()) * 1000000n,
    to: BigInt(to.getTime()) * 1000000n
  };
}
function formatMonthLabel(year, month) {
  return new Date(year, month, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric"
  });
}
function TxRow({
  tx,
  symbol,
  onEdit,
  onDelete
}) {
  const isExpense = tx.transactionType === "expense";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      layout: true,
      initial: { opacity: 0, x: -8 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: 8 },
      transition: { duration: 0.18 },
      "data-ocid": `tx-row-${String(tx.id)}`,
      className: "flex items-center gap-3 py-3 px-1 group cursor-pointer hover:bg-muted/40 rounded-lg transition-colors duration-150",
      onClick: () => onEdit(tx),
      tabIndex: 0,
      onKeyDown: (e) => e.key === "Enter" && onEdit(tx),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "h-9 w-9 rounded-xl flex items-center justify-center shrink-0",
              isExpense ? "bg-rose-500/15" : "bg-emerald-500/15"
            ),
            children: isExpense ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "h-4 w-4 text-rose-400" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-4 w-4 text-emerald-400" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: tx.note || (isExpense ? "Expense" : "Income") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: formatShortDate(tx.date) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: cn(
              "text-sm font-semibold tabular-nums shrink-0",
              isExpense ? "text-rose-400" : "text-emerald-400"
            ),
            children: [
              isExpense ? "−" : "+",
              formatCurrency(tx.amount, symbol)
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "aria-label": "Delete transaction",
            "data-ocid": `tx-delete-${String(tx.id)}`,
            onClick: (e) => {
              e.stopPropagation();
              onDelete(tx);
            },
            className: "opacity-0 group-hover:opacity-100 focus-visible:opacity-100 p-1 rounded text-muted-foreground hover:text-destructive transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
          }
        )
      ]
    }
  );
}
function EditWalletDialog({
  wallet,
  open,
  onOpenChange
}) {
  const updateWallet = useUpdateWallet();
  const [name, setName] = reactExports.useState(wallet.name);
  const [walletType, setWalletType] = reactExports.useState(wallet.walletType);
  const [color, setColor] = reactExports.useState(wallet.color ?? WALLET_COLORS[0].value);
  const [submitting, setSubmitting] = reactExports.useState(false);
  async function handleSave() {
    if (!name.trim()) {
      ue.error("Name is required");
      return;
    }
    const args = {
      id: wallet.id,
      name: name.trim(),
      walletType: walletType.toLowerCase(),
      color
    };
    setSubmitting(true);
    try {
      await updateWallet.mutateAsync(args);
      ue.success("Wallet updated");
      onOpenChange(false);
    } catch {
      ue.error("Failed to update wallet");
    } finally {
      setSubmitting(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "sm:max-w-md bg-card border-border",
      "data-ocid": "edit-wallet-dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Edit Wallet" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 mt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "edit-wallet-name", children: "Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "edit-wallet-name",
                value: name,
                onChange: (e) => setName(e.target.value),
                "data-ocid": "edit-wallet-name-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "edit-wallet-type", children: "Type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "edit-wallet-type",
                list: "edit-wallet-type-suggestions",
                value: walletType,
                onChange: (e) => setWalletType(e.target.value),
                "data-ocid": "edit-wallet-type-input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("datalist", { id: "edit-wallet-type-suggestions", children: WALLET_TYPE_SUGGESTIONS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s }, s)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Color" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", children: WALLET_COLORS.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "aria-label": c.label,
                onClick: () => setColor(c.value),
                className: cn(
                  "h-7 w-7 rounded-full border-2 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  color === c.value ? "border-foreground scale-110" : "border-transparent"
                ),
                style: { backgroundColor: c.value }
              },
              c.value
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                className: "flex-1",
                onClick: () => onOpenChange(false),
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "flex-1",
                disabled: submitting,
                onClick: handleSave,
                "data-ocid": "edit-wallet-save-btn",
                children: submitting ? "Saving…" : "Save Changes"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
function WalletDetailPage() {
  const { id } = useParams({ from: "/wallets/$id" });
  const navigate = useNavigate();
  const { data: wallets = [], isLoading: walletsLoading } = useWallets();
  const { data: allTransactions = [], isLoading: txLoading } = useTransactions(null);
  const { data: preferences } = usePreferences();
  const { currencySymbol } = useStore();
  const symbol = (preferences == null ? void 0 : preferences.currencySymbol) ?? currencySymbol;
  const deleteWallet = useDeleteWallet();
  const deleteTransaction = useDeleteTransaction();
  const wallet = wallets.find((w) => String(w.id) === id);
  const now = /* @__PURE__ */ new Date();
  const [viewYear, setViewYear] = reactExports.useState(now.getFullYear());
  const [viewMonth, setViewMonth] = reactExports.useState(now.getMonth());
  const [editOpen, setEditOpen] = reactExports.useState(false);
  const [deleteOpen, setDeleteOpen] = reactExports.useState(false);
  const [txFormOpen, setTxFormOpen] = reactExports.useState(false);
  const [editTx, setEditTx] = reactExports.useState();
  const [deleteTxTarget, setDeleteTxTarget] = reactExports.useState(
    null
  );
  const { from: rangeFrom, to: rangeTo } = getMonthRange(viewYear, viewMonth);
  const walletTransactions = reactExports.useMemo(() => {
    return allTransactions.filter(
      (tx) => String(tx.walletId) === id && tx.date >= rangeFrom && tx.date <= rangeTo
    ).sort((a, b) => Number(b.date - a.date));
  }, [allTransactions, id, rangeFrom, rangeTo]);
  const totalIncome = walletTransactions.filter((tx) => tx.transactionType === "income").reduce((s, tx) => s + tx.amount, 0n);
  const totalExpense = walletTransactions.filter((tx) => tx.transactionType === "expense").reduce((s, tx) => s + tx.amount, 0n);
  const txCount = allTransactions.filter(
    (tx) => String(tx.walletId) === id
  ).length;
  function prevMonth() {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  }
  function nextMonth() {
    const isCurrentMonth2 = viewYear === now.getFullYear() && viewMonth === now.getMonth();
    if (isCurrentMonth2) return;
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  }
  async function handleDeleteWallet() {
    if (!wallet) return;
    try {
      const result = await deleteWallet.mutateAsync(wallet.id);
      if (result === Variant_ok_hasTransactions.hasTransactions) {
        ue.error("Cannot delete wallet with existing transactions");
        setDeleteOpen(false);
        return;
      }
      ue.success("Wallet deleted");
      navigate({ to: "/wallets" });
    } catch {
      ue.error("Failed to delete wallet");
    }
  }
  async function handleDeleteTx() {
    if (!deleteTxTarget) return;
    try {
      await deleteTransaction.mutateAsync(deleteTxTarget.id);
      ue.success("Transaction deleted");
    } catch {
      ue.error("Failed to delete transaction");
    } finally {
      setDeleteTxTarget(null);
    }
  }
  function openEditTx(tx) {
    setEditTx(tx);
    setTxFormOpen(true);
  }
  const isCurrentMonth = viewYear === now.getFullYear() && viewMonth === now.getMonth();
  if (walletsLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(DetailSkeleton, {});
  if (!wallet) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex flex-col items-center gap-4 pt-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Wallet not found." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: () => navigate({ to: "/wallets" }), children: "Back to Wallets" })
    ] });
  }
  const accentColor = wallet.color ?? WALLET_COLORS[0].value;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-b border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 w-full", style: { backgroundColor: accentColor } }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Back to wallets",
              onClick: () => navigate({ to: "/wallets" }),
              className: "p-1.5 -ml-1.5 rounded-lg hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              "data-ocid": "wallet-detail-back-btn",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-5 w-5 text-muted-foreground" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl leading-none", "aria-hidden": true, children: getWalletIcon(wallet.walletType) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-lg font-display font-semibold text-foreground truncate", children: wallet.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "secondary",
                className: "capitalize text-xs shrink-0",
                children: wallet.walletType
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Edit wallet",
              onClick: () => setEditOpen(true),
              "data-ocid": "wallet-edit-btn",
              className: "p-1.5 rounded-lg hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "h-4 w-4 text-muted-foreground" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Delete wallet",
              onClick: () => setDeleteOpen(true),
              "data-ocid": "wallet-delete-btn",
              className: "p-1.5 rounded-lg hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4 text-muted-foreground" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-3xl font-display font-bold tabular-nums text-foreground",
            "data-ocid": "wallet-current-balance",
            children: formatCurrency(wallet.currentBalance, symbol)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Current balance" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-4 max-w-2xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between bg-card border border-border rounded-xl px-4 py-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "aria-label": "Previous month",
            onClick: prevMonth,
            className: "p-1 rounded-lg hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            "data-ocid": "month-prev-btn",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4 text-muted-foreground" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "text-sm font-medium text-foreground",
            "data-ocid": "month-label",
            children: formatMonthLabel(viewYear, viewMonth)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "aria-label": "Next month",
            onClick: nextMonth,
            disabled: isCurrentMonth,
            className: cn(
              "p-1 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isCurrentMonth ? "opacity-30 cursor-not-allowed" : "hover:bg-muted"
            ),
            "data-ocid": "month-next-btn",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 text-muted-foreground" })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-3.5 w-3.5 text-emerald-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: "Income" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xl font-display font-bold tabular-nums text-emerald-400",
              "data-ocid": "period-income",
              children: formatCurrency(totalIncome, symbol)
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "h-3.5 w-3.5 text-rose-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: "Expenses" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xl font-display font-bold tabular-nums text-rose-400",
              "data-ocid": "period-expenses",
              children: formatCurrency(totalExpense, symbol)
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Transactions" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
            walletTransactions.length,
            " this month"
          ] })
        ] }),
        txLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-9 rounded-xl" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-32 rounded" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-20 rounded" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-16 rounded" })
        ] }, i)) }) : walletTransactions.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center gap-2 py-10 text-center",
            "data-ocid": "tx-empty-state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                "No transactions for ",
                formatMonthLabel(viewYear, viewMonth),
                "."
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  variant: "outline",
                  onClick: () => {
                    setEditTx(void 0);
                    setTxFormOpen(true);
                  },
                  className: "gap-1.5 mt-1",
                  "data-ocid": "empty-add-tx-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" }),
                    "Add Transaction"
                  ]
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-1", "data-ocid": "tx-list", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: walletTransactions.map((tx, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          i > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border/50 my-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            TxRow,
            {
              tx,
              symbol,
              onEdit: openEditTx,
              onDelete: (t) => setDeleteTxTarget(t)
            }
          )
        ] }, String(tx.id))) }) })
      ] }),
      wallet.createdAt && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground text-center", children: [
        "Wallet created ",
        formatDate(wallet.createdAt)
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        "aria-label": "Add transaction",
        "data-ocid": "wallet-add-tx-fab",
        onClick: () => {
          setEditTx(void 0);
          setTxFormOpen(true);
        },
        className: "fixed bottom-24 right-5 h-14 w-14 rounded-2xl bg-primary text-primary-foreground shadow-elevated flex items-center justify-center transition-smooth hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring z-40",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-6 w-6" })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      TransactionForm,
      {
        open: txFormOpen,
        onOpenChange: (open) => {
          if (!open) setEditTx(void 0);
          setTxFormOpen(open);
        },
        defaultWalletId: wallet.id,
        editTransaction: editTx
      }
    ),
    editOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      EditWalletDialog,
      {
        wallet,
        open: editOpen,
        onOpenChange: setEditOpen
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialog, { open: deleteOpen, onOpenChange: setDeleteOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      AlertDialogContent,
      {
        className: "bg-card border-border",
        "data-ocid": "delete-wallet-dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogTitle, { className: "font-display", children: [
              'Delete "',
              wallet.name,
              '"?'
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: txCount > 0 ? `This wallet has ${txCount} transaction${txCount !== 1 ? "s" : ""}. You must delete all transactions before deleting the wallet.` : "This action cannot be undone. The wallet and all its data will be permanently removed." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "delete-wallet-cancel", children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: handleDeleteWallet,
                disabled: txCount > 0,
                "data-ocid": "delete-wallet-confirm",
                className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                children: "Delete Wallet"
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: !!deleteTxTarget,
        onOpenChange: (open) => !open && setDeleteTxTarget(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          AlertDialogContent,
          {
            className: "bg-card border-border",
            "data-ocid": "delete-tx-dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { className: "font-display", children: "Delete transaction?" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { children: [
                  (deleteTxTarget == null ? void 0 : deleteTxTarget.note) ? `"${deleteTxTarget.note}" — ${formatCurrency(deleteTxTarget.amount, symbol)}` : `${formatCurrency((deleteTxTarget == null ? void 0 : deleteTxTarget.amount) ?? 0n, symbol)} transaction`,
                  " ",
                  "will be permanently removed and the wallet balance will be adjusted."
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "delete-tx-cancel", children: "Cancel" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  AlertDialogAction,
                  {
                    onClick: handleDeleteTx,
                    "data-ocid": "delete-tx-confirm",
                    className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                    children: "Delete"
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  ] });
}
function DetailSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-b border-border px-4 pt-4 pb-5 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-1 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-8 rounded-lg" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-32 rounded" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-40 rounded" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-24 rounded" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded-xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 rounded-xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 rounded-xl" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 rounded-2xl" })
    ] })
  ] });
}
export {
  WalletDetailPage as default
};
