import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import { CheckCircle2, ChevronRight, Wallet } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useCreateWallet } from "../lib/mutations";
import { useUpdatePreferences } from "../lib/mutations";
import { useStore } from "../lib/store";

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
  { symbol: "A$", label: "AUD — Australian Dollar" },
];

const WALLET_TYPES = [
  { value: "cash", label: "Cash", emoji: "💵" },
  { value: "bank", label: "Bank Account", emoji: "🏦" },
  { value: "card", label: "Debit/Credit Card", emoji: "💳" },
  { value: "savings", label: "Savings Account", emoji: "🏧" },
  { value: "investment", label: "Investment", emoji: "📈" },
  { value: "other", label: "Other", emoji: "💼" },
];

interface FormValues {
  walletName: string;
  walletType: string;
  startingBalance: string;
}

export default function OnboardingPage() {
  const navigate = useNavigate();
  const createWallet = useCreateWallet();
  const updatePrefs = useUpdatePreferences();
  const { currencySymbol, setCurrencySymbol, darkMode, accentColor } =
    useStore();

  const [step, setStep] = useState<1 | 2>(1);
  const [selectedCurrency, setSelectedCurrency] = useState(currencySymbol);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      walletName: "My Cash",
      walletType: "cash",
      startingBalance: "0.00",
    },
  });

  const selectedWalletType = watch("walletType");

  function handleCurrencyNext() {
    setCurrencySymbol(selectedCurrency);
    setStep(2);
  }

  async function onSubmit(values: FormValues) {
    const balanceCents = BigInt(
      Math.round(Number.parseFloat(values.startingBalance) * 100),
    );
    try {
      await createWallet.mutateAsync({
        name: values.walletName,
        walletType: values.walletType,
        balance: balanceCents,
      });
      await updatePrefs.mutateAsync({
        currencySymbol: selectedCurrency,
        onboardingComplete: true,
        darkMode,
        accentColor,
      });
      toast.success("Welcome to RDMoney Pro!");
      navigate({ to: "/" });
    } catch {
      toast.error("Setup failed. Please try again.");
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center gap-3 mb-10"
      >
        <div className="w-14 h-14 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center">
          <Wallet className="w-7 h-7 text-primary" />
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-display font-semibold text-foreground tracking-tight">
            RDMoney Pro
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Your private finance tracker
          </p>
        </div>
      </motion.div>

      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-8">
        {[1, 2].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={cn(
                "w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium transition-colors",
                step >= s
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground",
              )}
            >
              {step > s ? <CheckCircle2 className="w-4 h-4" /> : s}
            </div>
            {s < 2 && (
              <div
                className={cn(
                  "w-8 h-0.5 rounded",
                  step > s ? "bg-primary" : "bg-muted",
                )}
              />
            )}
          </div>
        ))}
      </div>

      <motion.div
        key={step}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-sm"
      >
        {step === 1 && (
          <Card className="border-border bg-card shadow-elevated">
            <CardContent className="pt-6 space-y-5">
              <div>
                <h2 className="text-lg font-display font-semibold text-foreground">
                  Choose your currency
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  This will be used throughout the app for all monetary
                  displays.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2" data-ocid="currency-grid">
                {CURRENCIES.map(({ symbol, label }) => (
                  <button
                    key={symbol}
                    type="button"
                    data-ocid={`currency-option-${symbol}`}
                    onClick={() => setSelectedCurrency(symbol)}
                    className={cn(
                      "flex items-center gap-2.5 p-3 rounded-lg border text-left transition-all duration-150",
                      selectedCurrency === symbol
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-border bg-background text-muted-foreground hover:border-muted-foreground hover:text-foreground",
                    )}
                  >
                    <span className="text-lg font-mono tabular-nums w-6 text-center">
                      {symbol}
                    </span>
                    <span className="text-xs leading-tight truncate">
                      {label.split(" — ")[0]}
                    </span>
                  </button>
                ))}
              </div>

              <Button
                className="w-full"
                onClick={handleCurrencyNext}
                data-ocid="currency-next-btn"
              >
                Continue <ChevronRight className="w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        )}

        {step === 2 && (
          <Card className="border-border bg-card shadow-elevated">
            <CardContent className="pt-6 space-y-5">
              <div>
                <h2 className="text-lg font-display font-semibold text-foreground">
                  Create your first wallet
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  You can add more wallets anytime from the Wallets tab.
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Wallet type */}
                <div className="space-y-1.5">
                  <Label>Wallet type</Label>
                  <div
                    className="grid grid-cols-3 gap-2"
                    data-ocid="wallet-type-grid"
                  >
                    {WALLET_TYPES.map(({ value, label, emoji }) => (
                      <button
                        key={value}
                        type="button"
                        data-ocid={`wallet-type-${value}`}
                        onClick={() => setValue("walletType", value)}
                        className={cn(
                          "flex flex-col items-center gap-1 p-2.5 rounded-lg border text-center transition-all duration-150",
                          selectedWalletType === value
                            ? "border-primary bg-primary/10 text-foreground"
                            : "border-border bg-background text-muted-foreground hover:border-muted-foreground hover:text-foreground",
                        )}
                      >
                        <span className="text-xl">{emoji}</span>
                        <span className="text-[11px] leading-tight">
                          {label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Wallet name */}
                <div className="space-y-1.5">
                  <Label htmlFor="walletName">Wallet name</Label>
                  <Input
                    id="walletName"
                    placeholder="e.g. Main Checking"
                    data-ocid="wallet-name-input"
                    {...register("walletName", {
                      required: "Wallet name is required",
                    })}
                  />
                  {errors.walletName && (
                    <p className="text-xs text-destructive">
                      {errors.walletName.message}
                    </p>
                  )}
                </div>

                {/* Starting balance */}
                <div className="space-y-1.5">
                  <Label htmlFor="startingBalance">
                    Starting balance ({selectedCurrency})
                  </Label>
                  <Input
                    id="startingBalance"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    data-ocid="starting-balance-input"
                    className="font-mono tabular-nums"
                    {...register("startingBalance", {
                      required: "Balance is required",
                      min: { value: 0, message: "Balance cannot be negative" },
                    })}
                  />
                  {errors.startingBalance && (
                    <p className="text-xs text-destructive">
                      {errors.startingBalance.message}
                    </p>
                  )}
                </div>

                <div className="flex gap-3 pt-1">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(1)}
                    className="flex-1"
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1"
                    disabled={isSubmitting}
                    data-ocid="onboarding-submit-btn"
                  >
                    {isSubmitting ? "Setting up…" : "Get Started"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}
      </motion.div>

      <p className="text-xs text-muted-foreground mt-8 text-center">
        All data stored locally on your device. No cloud. No tracking.
      </p>
    </div>
  );
}
