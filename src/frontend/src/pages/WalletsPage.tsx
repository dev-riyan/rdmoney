import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import { Plus, Wallet as WalletIcon } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { usePreferences, useWallets } from "../lib/backend";
import { useCreateWallet } from "../lib/mutations";
import { useStore } from "../lib/store";
import { formatCurrency } from "../lib/utils";
import type { CreateWalletArgs } from "../types";

const WALLET_COLORS = [
  { label: "Emerald", value: "#22c55e" },
  { label: "Sky", value: "#0ea5e9" },
  { label: "Violet", value: "#8b5cf6" },
  { label: "Amber", value: "#f59e0b" },
  { label: "Rose", value: "#f43f5e" },
  { label: "Slate", value: "#64748b" },
];

const WALLET_TYPE_SUGGESTIONS = [
  "Cash",
  "Bank",
  "Card",
  "Savings",
  "Digital Wallet",
];

const WALLET_TYPE_ICONS: Record<string, string> = {
  cash: "💵",
  bank: "🏦",
  card: "💳",
  savings: "🏧",
  "digital wallet": "📱",
  other: "👛",
};

function getWalletIcon(type: string): string {
  return WALLET_TYPE_ICONS[type.toLowerCase()] ?? "👛";
}

function WalletCardSkeleton() {
  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden animate-pulse">
      <div className="h-1 w-full bg-muted" />
      <div className="p-5 space-y-4">
        <div className="flex items-start justify-between">
          <Skeleton className="h-4 w-28 rounded" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
        <Skeleton className="h-8 w-32 rounded" />
      </div>
    </div>
  );
}

interface WalletFormState {
  name: string;
  walletType: string;
  balance: string;
  color: string;
}

export default function WalletsPage() {
  const navigate = useNavigate();
  const { data: wallets = [], isLoading } = useWallets();
  const { data: preferences } = usePreferences();
  const createWallet = useCreateWallet();
  const { currencySymbol } = useStore();
  const symbol = preferences?.currencySymbol ?? currencySymbol;

  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState<WalletFormState>({
    name: "",
    walletType: "Cash",
    balance: "",
    color: WALLET_COLORS[0].value,
  });
  const [submitting, setSubmitting] = useState(false);

  const totalBalance = wallets.reduce((sum, w) => sum + w.currentBalance, 0n);

  function resetForm() {
    setForm({
      name: "",
      walletType: "Cash",
      balance: "",
      color: WALLET_COLORS[0].value,
    });
  }

  async function handleCreate() {
    if (!form.name.trim()) {
      toast.error("Wallet name is required");
      return;
    }
    const balanceCents = BigInt(
      Math.round((Number.parseFloat(form.balance || "0") || 0) * 100),
    );
    const args: CreateWalletArgs = {
      name: form.name.trim(),
      walletType: form.walletType.toLowerCase(),
      balance: balanceCents,
      color: form.color,
    };
    setSubmitting(true);
    try {
      await createWallet.mutateAsync(args);
      toast.success(`${form.name} wallet created`);
      resetForm();
      setDialogOpen(false);
    } catch {
      toast.error("Failed to create wallet");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="p-4 pb-24 space-y-5 max-w-2xl mx-auto">
      {/* Page header */}
      <div className="flex items-center justify-between h-10">
        <h1 className="text-xl font-display font-semibold text-foreground">
          Wallets
        </h1>
        <Button
          size="sm"
          onClick={() => setDialogOpen(true)}
          data-ocid="create-wallet-btn"
          className="gap-1.5"
        >
          <Plus className="h-4 w-4" />
          New Wallet
        </Button>
      </div>

      {/* Total balance banner */}
      {!isLoading && wallets.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="rounded-2xl bg-card border border-border p-5 shadow-elevated"
        >
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
            Total Balance
          </p>
          <p
            className="text-3xl font-display font-bold tabular-nums text-foreground"
            data-ocid="total-balance"
          >
            {formatCurrency(totalBalance, symbol)}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Across {wallets.length} wallet{wallets.length !== 1 ? "s" : ""}
          </p>
        </motion.div>
      )}

      {/* Wallet grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[1, 2, 3].map((i) => (
            <WalletCardSkeleton key={i} />
          ))}
        </div>
      ) : wallets.length === 0 ? (
        <EmptyState onAdd={() => setDialogOpen(true)} />
      ) : (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          data-ocid="wallets-grid"
        >
          {wallets.map((wallet, i) => (
            <motion.button
              key={String(wallet.id)}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: i * 0.05 }}
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              data-ocid={`wallet-card-${String(wallet.id)}`}
              onClick={() =>
                navigate({
                  to: "/wallets/$id",
                  params: { id: String(wallet.id) },
                })
              }
              className="text-left rounded-2xl border border-border bg-card overflow-hidden transition-smooth hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {/* Color accent strip */}
              <div
                className="h-1 w-full"
                style={{
                  backgroundColor: wallet.color ?? WALLET_COLORS[0].value,
                }}
              />
              <div className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-lg leading-none" aria-hidden>
                      {getWalletIcon(wallet.walletType)}
                    </span>
                    <span className="font-medium text-foreground truncate">
                      {wallet.name}
                    </span>
                  </div>
                  <Badge
                    variant="secondary"
                    className="text-xs shrink-0 capitalize"
                  >
                    {wallet.walletType}
                  </Badge>
                </div>
                <p className="text-2xl font-display font-bold tabular-nums text-foreground">
                  {formatCurrency(wallet.currentBalance, symbol)}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      )}

      {/* Create wallet dialog */}
      <Dialog
        open={dialogOpen}
        onOpenChange={(open) => {
          if (!open) resetForm();
          setDialogOpen(open);
        }}
      >
        <DialogContent
          className="sm:max-w-md bg-card border-border"
          data-ocid="create-wallet-dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display">New Wallet</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-2">
            {/* Name */}
            <div className="space-y-1.5">
              <Label htmlFor="wallet-name">Name</Label>
              <Input
                id="wallet-name"
                placeholder="e.g. SBI Bank"
                data-ocid="wallet-name-input"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
              />
            </div>

            {/* Type */}
            <div className="space-y-1.5">
              <Label htmlFor="wallet-type">Type</Label>
              <Input
                id="wallet-type"
                placeholder="Cash, Bank, Card, Savings…"
                data-ocid="wallet-type-input"
                list="wallet-type-suggestions"
                value={form.walletType}
                onChange={(e) =>
                  setForm((f) => ({ ...f, walletType: e.target.value }))
                }
              />
              <datalist id="wallet-type-suggestions">
                {WALLET_TYPE_SUGGESTIONS.map((s) => (
                  <option key={s} value={s} />
                ))}
              </datalist>
            </div>

            {/* Starting balance */}
            <div className="space-y-1.5">
              <Label htmlFor="wallet-balance">
                Starting Balance ({symbol})
              </Label>
              <Input
                id="wallet-balance"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                data-ocid="wallet-balance-input"
                className="font-mono tabular-nums"
                value={form.balance}
                onChange={(e) =>
                  setForm((f) => ({ ...f, balance: e.target.value }))
                }
              />
            </div>

            {/* Color picker */}
            <div className="space-y-2">
              <Label>Color</Label>
              <div
                className="flex gap-2 flex-wrap"
                data-ocid="wallet-color-picker"
              >
                {WALLET_COLORS.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    aria-label={c.label}
                    onClick={() => setForm((f) => ({ ...f, color: c.value }))}
                    className={cn(
                      "h-7 w-7 rounded-full border-2 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      form.color === c.value
                        ? "border-foreground scale-110"
                        : "border-transparent",
                    )}
                    style={{ backgroundColor: c.value }}
                  />
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  resetForm();
                  setDialogOpen(false);
                }}
              >
                Cancel
              </Button>
              <Button
                className="flex-1"
                disabled={submitting || !form.name.trim()}
                onClick={handleCreate}
                data-ocid="wallet-create-submit"
              >
                {submitting ? "Creating…" : "Create Wallet"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col items-center justify-center py-20 gap-4 text-center"
      data-ocid="wallets-empty-state"
    >
      <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center">
        <WalletIcon className="h-8 w-8 text-muted-foreground" />
      </div>
      <div className="space-y-1">
        <p className="font-display font-semibold text-foreground">
          No wallets yet
        </p>
        <p className="text-sm text-muted-foreground max-w-xs">
          Create your first wallet to start tracking your finances.
        </p>
      </div>
      <Button
        onClick={onAdd}
        data-ocid="empty-create-wallet-btn"
        className="gap-1.5 mt-2"
      >
        <Plus className="h-4 w-4" />
        Create First Wallet
      </Button>
    </motion.div>
  );
}
