import { a as useNavigate, b as useStore, r as reactExports, j as jsxRuntimeExports, c as cn } from "./index-FC8DzDuK.js";
import { B as Button } from "./button-BDk4J-T8.js";
import { C as Card, a as CardContent } from "./card-Dj_1HRFO.js";
import { L as Label, I as Input } from "./label-B5Ky7Mrw.js";
import { u as useForm } from "./index.esm-8uEvqNxL.js";
import { u as ue } from "./index-D7BOSH5k.js";
import { u as useCreateWallet, a as useUpdatePreferences } from "./mutations-CXRxdmzU.js";
import { m as motion } from "./proxy-Dn3BoEpE.js";
import { W as Wallet } from "./wallet-ClX1tU6P.js";
import { c as createLucideIcon } from "./createLucideIcon-BCopO4hW.js";
import { C as ChevronRight } from "./chevron-right-Buja8DmL.js";
import "./index-CfgA0UZI.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode);
const CURRENCIES = [
  { symbol: "$", label: "USD — US Dollar" },
  { symbol: "€", label: "EUR — Euro" },
  { symbol: "£", label: "GBP — British Pound" },
  { symbol: "¥", label: "JPY — Japanese Yen" },
  { symbol: "₹", label: "INR — Indian Rupee" },
  { symbol: "₩", label: "KRW — South Korean Won" },
  { symbol: "₦", label: "NGN — Nigerian Naira" },
  { symbol: "₱", label: "PHP — Philippine Peso" },
  { symbol: "₿", label: "BTC — Bitcoin" },
  { symbol: "R$", label: "BRL — Brazilian Real" },
  { symbol: "CA$", label: "CAD — Canadian Dollar" },
  { symbol: "A$", label: "AUD — Australian Dollar" }
];
const WALLET_TYPES = [
  { value: "cash", label: "Cash", emoji: "💵" },
  { value: "bank", label: "Bank Account", emoji: "🏦" },
  { value: "card", label: "Debit/Credit Card", emoji: "💳" },
  { value: "savings", label: "Savings Account", emoji: "🏧" },
  { value: "investment", label: "Investment", emoji: "📈" },
  { value: "other", label: "Other", emoji: "💼" }
];
function OnboardingPage() {
  const navigate = useNavigate();
  const createWallet = useCreateWallet();
  const updatePrefs = useUpdatePreferences();
  const { currencySymbol, setCurrencySymbol, darkMode, accentColor } = useStore();
  const [step, setStep] = reactExports.useState(1);
  const [selectedCurrency, setSelectedCurrency] = reactExports.useState(currencySymbol);
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      walletName: "My Cash",
      walletType: "cash",
      startingBalance: "0.00"
    }
  });
  const selectedWalletType = watch("walletType");
  function handleCurrencyNext() {
    setCurrencySymbol(selectedCurrency);
    setStep(2);
  }
  async function onSubmit(values) {
    const balanceCents = BigInt(
      Math.round(Number.parseFloat(values.startingBalance) * 100)
    );
    try {
      await createWallet.mutateAsync({
        name: values.walletName,
        walletType: values.walletType,
        balance: balanceCents
      });
      await updatePrefs.mutateAsync({
        currencySymbol: selectedCurrency,
        onboardingComplete: true,
        darkMode,
        accentColor
      });
      ue.success("Welcome to RDMoney Pro!");
      navigate({ to: "/" });
    } catch {
      ue.error("Setup failed. Please try again.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background flex flex-col items-center justify-center p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        className: "flex flex-col items-center gap-3 mb-10",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-7 h-7 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-semibold text-foreground tracking-tight", children: "RDMoney Pro" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Your private finance tracker" })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 mb-8", children: [1, 2].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: cn(
            "w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium transition-colors",
            step >= s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
          ),
          children: step > s ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4" }) : s
        }
      ),
      s < 2 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: cn(
            "w-8 h-0.5 rounded",
            step > s ? "bg-primary" : "bg-muted"
          )
        }
      )
    ] }, s)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, x: 20 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.3 },
        className: "w-full max-w-sm",
        children: [
          step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border bg-card shadow-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-6 space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-display font-semibold text-foreground", children: "Choose your currency" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "This will be used throughout the app for all monetary displays." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", "data-ocid": "currency-grid", children: CURRENCIES.map(({ symbol, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "data-ocid": `currency-option-${symbol}`,
                onClick: () => setSelectedCurrency(symbol),
                className: cn(
                  "flex items-center gap-2.5 p-3 rounded-lg border text-left transition-all duration-150",
                  selectedCurrency === symbol ? "border-primary bg-primary/10 text-foreground" : "border-border bg-background text-muted-foreground hover:border-muted-foreground hover:text-foreground"
                ),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg font-mono tabular-nums w-6 text-center", children: symbol }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs leading-tight truncate", children: label.split(" — ")[0] })
                ]
              },
              symbol
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                className: "w-full",
                onClick: handleCurrencyNext,
                "data-ocid": "currency-next-btn",
                children: [
                  "Continue ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
                ]
              }
            )
          ] }) }),
          step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border bg-card shadow-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-6 space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-display font-semibold text-foreground", children: "Create your first wallet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "You can add more wallets anytime from the Wallets tab." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit(onSubmit), className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Wallet type" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "grid grid-cols-3 gap-2",
                    "data-ocid": "wallet-type-grid",
                    children: WALLET_TYPES.map(({ value, label, emoji }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        "data-ocid": `wallet-type-${value}`,
                        onClick: () => setValue("walletType", value),
                        className: cn(
                          "flex flex-col items-center gap-1 p-2.5 rounded-lg border text-center transition-all duration-150",
                          selectedWalletType === value ? "border-primary bg-primary/10 text-foreground" : "border-border bg-background text-muted-foreground hover:border-muted-foreground hover:text-foreground"
                        ),
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: emoji }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] leading-tight", children: label })
                        ]
                      },
                      value
                    ))
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "walletName", children: "Wallet name" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "walletName",
                    placeholder: "e.g. Main Checking",
                    "data-ocid": "wallet-name-input",
                    ...register("walletName", {
                      required: "Wallet name is required"
                    })
                  }
                ),
                errors.walletName && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.walletName.message })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "startingBalance", children: [
                  "Starting balance (",
                  selectedCurrency,
                  ")"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "startingBalance",
                    type: "number",
                    step: "0.01",
                    min: "0",
                    placeholder: "0.00",
                    "data-ocid": "starting-balance-input",
                    className: "font-mono tabular-nums",
                    ...register("startingBalance", {
                      required: "Balance is required",
                      min: { value: 0, message: "Balance cannot be negative" }
                    })
                  }
                ),
                errors.startingBalance && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.startingBalance.message })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    onClick: () => setStep(1),
                    className: "flex-1",
                    children: "Back"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "submit",
                    className: "flex-1",
                    disabled: isSubmitting,
                    "data-ocid": "onboarding-submit-btn",
                    children: isSubmitting ? "Setting up…" : "Get Started"
                  }
                )
              ] })
            ] })
          ] }) })
        ]
      },
      step
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-8 text-center", children: "All data stored locally on your device. No cloud. No tracking." })
  ] });
}
export {
  OnboardingPage as default
};
