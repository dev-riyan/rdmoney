import { a as useNavigate, d as useWallets, l as usePreferences, b as useStore, r as reactExports, j as jsxRuntimeExports, i as formatCurrency, c as cn, S as Skeleton } from "./index-FC8DzDuK.js";
import { P as Plus, B as Badge, D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-j2KAsR09.js";
import { B as Button } from "./button-BDk4J-T8.js";
import { L as Label, I as Input } from "./label-B5Ky7Mrw.js";
import { u as ue } from "./index-D7BOSH5k.js";
import { u as useCreateWallet } from "./mutations-CXRxdmzU.js";
import { m as motion } from "./proxy-Dn3BoEpE.js";
import { W as Wallet } from "./wallet-ClX1tU6P.js";
import "./createLucideIcon-BCopO4hW.js";
import "./index-CfgA0UZI.js";
import "./index-BpZlBhzh.js";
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
function WalletCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border bg-card overflow-hidden animate-pulse", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 w-full bg-muted" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-28 rounded" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16 rounded-full" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-32 rounded" })
    ] })
  ] });
}
function WalletsPage() {
  const navigate = useNavigate();
  const { data: wallets = [], isLoading } = useWallets();
  const { data: preferences } = usePreferences();
  const createWallet = useCreateWallet();
  const { currencySymbol } = useStore();
  const symbol = (preferences == null ? void 0 : preferences.currencySymbol) ?? currencySymbol;
  const [dialogOpen, setDialogOpen] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({
    name: "",
    walletType: "Cash",
    balance: "",
    color: WALLET_COLORS[0].value
  });
  const [submitting, setSubmitting] = reactExports.useState(false);
  const totalBalance = wallets.reduce((sum, w) => sum + w.currentBalance, 0n);
  function resetForm() {
    setForm({
      name: "",
      walletType: "Cash",
      balance: "",
      color: WALLET_COLORS[0].value
    });
  }
  async function handleCreate() {
    if (!form.name.trim()) {
      ue.error("Wallet name is required");
      return;
    }
    const balanceCents = BigInt(
      Math.round((Number.parseFloat(form.balance || "0") || 0) * 100)
    );
    const args = {
      name: form.name.trim(),
      walletType: form.walletType.toLowerCase(),
      balance: balanceCents,
      color: form.color
    };
    setSubmitting(true);
    try {
      await createWallet.mutateAsync(args);
      ue.success(`${form.name} wallet created`);
      resetForm();
      setDialogOpen(false);
    } catch {
      ue.error("Failed to create wallet");
    } finally {
      setSubmitting(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 pb-24 space-y-5 max-w-2xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between h-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-semibold text-foreground", children: "Wallets" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          onClick: () => setDialogOpen(true),
          "data-ocid": "create-wallet-btn",
          className: "gap-1.5",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
            "New Wallet"
          ]
        }
      )
    ] }),
    !isLoading && wallets.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -8 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.25 },
        className: "rounded-2xl bg-card border border-border p-5 shadow-elevated",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1", children: "Total Balance" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-3xl font-display font-bold tabular-nums text-foreground",
              "data-ocid": "total-balance",
              children: formatCurrency(totalBalance, symbol)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
            "Across ",
            wallets.length,
            " wallet",
            wallets.length !== 1 ? "s" : ""
          ] })
        ]
      }
    ),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(WalletCardSkeleton, {}, i)) }) : wallets.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { onAdd: () => setDialogOpen(true) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
        "data-ocid": "wallets-grid",
        children: wallets.map((wallet, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.button,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.22, delay: i * 0.05 },
            whileHover: { scale: 1.015 },
            whileTap: { scale: 0.985 },
            "data-ocid": `wallet-card-${String(wallet.id)}`,
            onClick: () => navigate({
              to: "/wallets/$id",
              params: { id: String(wallet.id) }
            }),
            className: "text-left rounded-2xl border border-border bg-card overflow-hidden transition-smooth hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-1 w-full",
                  style: {
                    backgroundColor: wallet.color ?? WALLET_COLORS[0].value
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg leading-none", "aria-hidden": true, children: getWalletIcon(wallet.walletType) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground truncate", children: wallet.name })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "secondary",
                      className: "text-xs shrink-0 capitalize",
                      children: wallet.walletType
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-display font-bold tabular-nums text-foreground", children: formatCurrency(wallet.currentBalance, symbol) })
              ] })
            ]
          },
          String(wallet.id)
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: dialogOpen,
        onOpenChange: (open) => {
          if (!open) resetForm();
          setDialogOpen(open);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "sm:max-w-md bg-card border-border",
            "data-ocid": "create-wallet-dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "New Wallet" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 mt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "wallet-name", children: "Name" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "wallet-name",
                      placeholder: "e.g. SBI Bank",
                      "data-ocid": "wallet-name-input",
                      value: form.name,
                      onChange: (e) => setForm((f) => ({ ...f, name: e.target.value }))
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "wallet-type", children: "Type" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "wallet-type",
                      placeholder: "Cash, Bank, Card, Savings…",
                      "data-ocid": "wallet-type-input",
                      list: "wallet-type-suggestions",
                      value: form.walletType,
                      onChange: (e) => setForm((f) => ({ ...f, walletType: e.target.value }))
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("datalist", { id: "wallet-type-suggestions", children: WALLET_TYPE_SUGGESTIONS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s }, s)) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "wallet-balance", children: [
                    "Starting Balance (",
                    symbol,
                    ")"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "wallet-balance",
                      type: "number",
                      step: "0.01",
                      min: "0",
                      placeholder: "0.00",
                      "data-ocid": "wallet-balance-input",
                      className: "font-mono tabular-nums",
                      value: form.balance,
                      onChange: (e) => setForm((f) => ({ ...f, balance: e.target.value }))
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Color" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "flex gap-2 flex-wrap",
                      "data-ocid": "wallet-color-picker",
                      children: WALLET_COLORS.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          "aria-label": c.label,
                          onClick: () => setForm((f) => ({ ...f, color: c.value })),
                          className: cn(
                            "h-7 w-7 rounded-full border-2 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            form.color === c.value ? "border-foreground scale-110" : "border-transparent"
                          ),
                          style: { backgroundColor: c.value }
                        },
                        c.value
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "outline",
                      className: "flex-1",
                      onClick: () => {
                        resetForm();
                        setDialogOpen(false);
                      },
                      children: "Cancel"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      className: "flex-1",
                      disabled: submitting || !form.name.trim(),
                      onClick: handleCreate,
                      "data-ocid": "wallet-create-submit",
                      children: submitting ? "Creating…" : "Create Wallet"
                    }
                  )
                ] })
              ] })
            ]
          }
        )
      }
    )
  ] });
}
function EmptyState({ onAdd }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.97 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.25 },
      className: "flex flex-col items-center justify-center py-20 gap-4 text-center",
      "data-ocid": "wallets-empty-state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-2xl bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "h-8 w-8 text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "No wallets yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs", children: "Create your first wallet to start tracking your finances." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: onAdd,
            "data-ocid": "empty-create-wallet-btn",
            className: "gap-1.5 mt-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
              "Create First Wallet"
            ]
          }
        )
      ]
    }
  );
}
export {
  WalletsPage as default
};
