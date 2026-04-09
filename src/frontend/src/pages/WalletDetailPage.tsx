import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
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
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Edit2,
  Plus,
  Trash2,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { TransactionForm } from "../components/TransactionForm";
import { usePreferences, useTransactions, useWallets } from "../lib/backend";
import {
  useDeleteTransaction,
  useDeleteWallet,
  useUpdateWallet,
} from "../lib/mutations";
import { useStore } from "../lib/store";
import { formatCurrency, formatDate, formatShortDate } from "../lib/utils";
import type { Transaction, UpdateWalletArgs, Wallet } from "../types";
import { Variant_ok_hasTransactions } from "../types";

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

function getMonthRange(year: number, month: number) {
  const from = new Date(year, month, 1);
  const to = new Date(year, month + 1, 0, 23, 59, 59, 999);
  return {
    from: BigInt(from.getTime()) * 1_000_000n,
    to: BigInt(to.getTime()) * 1_000_000n,
  };
}

function formatMonthLabel(year: number, month: number) {
  return new Date(year, month, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

// ── Transaction row ──────────────────────────────────────────────────────────
function TxRow({
  tx,
  symbol,
  onEdit,
  onDelete,
}: {
  tx: Transaction;
  symbol: string;
  onEdit: (tx: Transaction) => void;
  onDelete: (tx: Transaction) => void;
}) {
  const isExpense = tx.transactionType === "expense";
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 8 }}
      transition={{ duration: 0.18 }}
      data-ocid={`tx-row-${String(tx.id)}`}
      className="flex items-center gap-3 py-3 px-1 group cursor-pointer hover:bg-muted/40 rounded-lg transition-colors duration-150"
      onClick={() => onEdit(tx)}
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onEdit(tx)}
    >
      <div
        className={cn(
          "h-9 w-9 rounded-xl flex items-center justify-center shrink-0",
          isExpense ? "bg-rose-500/15" : "bg-emerald-500/15",
        )}
      >
        {isExpense ? (
          <TrendingDown className="h-4 w-4 text-rose-400" />
        ) : (
          <TrendingUp className="h-4 w-4 text-emerald-400" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">
          {tx.note || (isExpense ? "Expense" : "Income")}
        </p>
        <p className="text-xs text-muted-foreground">
          {formatShortDate(tx.date)}
        </p>
      </div>

      <span
        className={cn(
          "text-sm font-semibold tabular-nums shrink-0",
          isExpense ? "text-rose-400" : "text-emerald-400",
        )}
      >
        {isExpense ? "−" : "+"}
        {formatCurrency(tx.amount, symbol)}
      </span>

      <button
        type="button"
        aria-label="Delete transaction"
        data-ocid={`tx-delete-${String(tx.id)}`}
        onClick={(e) => {
          e.stopPropagation();
          onDelete(tx);
        }}
        className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100 p-1 rounded text-muted-foreground hover:text-destructive transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </motion.div>
  );
}

// ── Edit wallet dialog ───────────────────────────────────────────────────────
function EditWalletDialog({
  wallet,
  open,
  onOpenChange,
}: {
  wallet: Wallet;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const updateWallet = useUpdateWallet();
  const [name, setName] = useState(wallet.name);
  const [walletType, setWalletType] = useState(wallet.walletType);
  const [color, setColor] = useState(wallet.color ?? WALLET_COLORS[0].value);
  const [submitting, setSubmitting] = useState(false);

  async function handleSave() {
    if (!name.trim()) {
      toast.error("Name is required");
      return;
    }
    const args: UpdateWalletArgs = {
      id: wallet.id,
      name: name.trim(),
      walletType: walletType.toLowerCase(),
      color,
    };
    setSubmitting(true);
    try {
      await updateWallet.mutateAsync(args);
      toast.success("Wallet updated");
      onOpenChange(false);
    } catch {
      toast.error("Failed to update wallet");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-md bg-card border-border"
        data-ocid="edit-wallet-dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display">Edit Wallet</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 mt-2">
          <div className="space-y-1.5">
            <Label htmlFor="edit-wallet-name">Name</Label>
            <Input
              id="edit-wallet-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              data-ocid="edit-wallet-name-input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="edit-wallet-type">Type</Label>
            <Input
              id="edit-wallet-type"
              list="edit-wallet-type-suggestions"
              value={walletType}
              onChange={(e) => setWalletType(e.target.value)}
              data-ocid="edit-wallet-type-input"
            />
            <datalist id="edit-wallet-type-suggestions">
              {WALLET_TYPE_SUGGESTIONS.map((s) => (
                <option key={s} value={s} />
              ))}
            </datalist>
          </div>
          <div className="space-y-2">
            <Label>Color</Label>
            <div className="flex gap-2 flex-wrap">
              {WALLET_COLORS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  aria-label={c.label}
                  onClick={() => setColor(c.value)}
                  className={cn(
                    "h-7 w-7 rounded-full border-2 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    color === c.value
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
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              className="flex-1"
              disabled={submitting}
              onClick={handleSave}
              data-ocid="edit-wallet-save-btn"
            >
              {submitting ? "Saving…" : "Save Changes"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ── Main page ────────────────────────────────────────────────────────────────
export default function WalletDetailPage() {
  const { id } = useParams({ from: "/wallets/$id" });
  const navigate = useNavigate();

  const { data: wallets = [], isLoading: walletsLoading } = useWallets();
  const { data: allTransactions = [], isLoading: txLoading } =
    useTransactions(null);
  const { data: preferences } = usePreferences();
  const { currencySymbol } = useStore();
  const symbol = preferences?.currencySymbol ?? currencySymbol;

  const deleteWallet = useDeleteWallet();
  const deleteTransaction = useDeleteTransaction();

  const wallet = wallets.find((w) => String(w.id) === id);

  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [txFormOpen, setTxFormOpen] = useState(false);
  const [editTx, setEditTx] = useState<Transaction | undefined>();
  const [deleteTxTarget, setDeleteTxTarget] = useState<Transaction | null>(
    null,
  );

  const { from: rangeFrom, to: rangeTo } = getMonthRange(viewYear, viewMonth);

  const walletTransactions = useMemo(() => {
    return allTransactions
      .filter(
        (tx) =>
          String(tx.walletId) === id &&
          tx.date >= rangeFrom &&
          tx.date <= rangeTo,
      )
      .sort((a, b) => Number(b.date - a.date));
  }, [allTransactions, id, rangeFrom, rangeTo]);

  const totalIncome = walletTransactions
    .filter((tx) => tx.transactionType === "income")
    .reduce((s, tx) => s + tx.amount, 0n);

  const totalExpense = walletTransactions
    .filter((tx) => tx.transactionType === "expense")
    .reduce((s, tx) => s + tx.amount, 0n);

  const txCount = allTransactions.filter(
    (tx) => String(tx.walletId) === id,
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
    const isCurrentMonth =
      viewYear === now.getFullYear() && viewMonth === now.getMonth();
    if (isCurrentMonth) return;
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
        toast.error("Cannot delete wallet with existing transactions");
        setDeleteOpen(false);
        return;
      }
      toast.success("Wallet deleted");
      navigate({ to: "/wallets" });
    } catch {
      toast.error("Failed to delete wallet");
    }
  }

  async function handleDeleteTx() {
    if (!deleteTxTarget) return;
    try {
      await deleteTransaction.mutateAsync(deleteTxTarget.id);
      toast.success("Transaction deleted");
    } catch {
      toast.error("Failed to delete transaction");
    } finally {
      setDeleteTxTarget(null);
    }
  }

  function openEditTx(tx: Transaction) {
    setEditTx(tx);
    setTxFormOpen(true);
  }

  const isCurrentMonth =
    viewYear === now.getFullYear() && viewMonth === now.getMonth();

  if (walletsLoading) return <DetailSkeleton />;

  if (!wallet) {
    return (
      <div className="p-4 flex flex-col items-center gap-4 pt-20 text-center">
        <p className="text-muted-foreground">Wallet not found.</p>
        <Button variant="outline" onClick={() => navigate({ to: "/wallets" })}>
          Back to Wallets
        </Button>
      </div>
    );
  }

  const accentColor = wallet.color ?? WALLET_COLORS[0].value;

  return (
    <div className="pb-24">
      {/* Colored header */}
      <div className="bg-card border-b border-border">
        <div className="h-1 w-full" style={{ backgroundColor: accentColor }} />
        <div className="px-4 pt-4 pb-5">
          <div className="flex items-center gap-3 mb-4">
            <button
              type="button"
              aria-label="Back to wallets"
              onClick={() => navigate({ to: "/wallets" })}
              className="p-1.5 -ml-1.5 rounded-lg hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              data-ocid="wallet-detail-back-btn"
            >
              <ArrowLeft className="h-5 w-5 text-muted-foreground" />
            </button>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xl leading-none" aria-hidden>
                  {getWalletIcon(wallet.walletType)}
                </span>
                <h1 className="text-lg font-display font-semibold text-foreground truncate">
                  {wallet.name}
                </h1>
                <Badge
                  variant="secondary"
                  className="capitalize text-xs shrink-0"
                >
                  {wallet.walletType}
                </Badge>
              </div>
            </div>
            <button
              type="button"
              aria-label="Edit wallet"
              onClick={() => setEditOpen(true)}
              data-ocid="wallet-edit-btn"
              className="p-1.5 rounded-lg hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Edit2 className="h-4 w-4 text-muted-foreground" />
            </button>
            <button
              type="button"
              aria-label="Delete wallet"
              onClick={() => setDeleteOpen(true)}
              data-ocid="wallet-delete-btn"
              className="p-1.5 rounded-lg hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Trash2 className="h-4 w-4 text-muted-foreground" />
            </button>
          </div>

          <p
            className="text-3xl font-display font-bold tabular-nums text-foreground"
            data-ocid="wallet-current-balance"
          >
            {formatCurrency(wallet.currentBalance, symbol)}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Current balance
          </p>
        </div>
      </div>

      <div className="p-4 space-y-4 max-w-2xl mx-auto">
        {/* Month picker */}
        <div className="flex items-center justify-between bg-card border border-border rounded-xl px-4 py-2.5">
          <button
            type="button"
            aria-label="Previous month"
            onClick={prevMonth}
            className="p-1 rounded-lg hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            data-ocid="month-prev-btn"
          >
            <ChevronLeft className="h-4 w-4 text-muted-foreground" />
          </button>
          <span
            className="text-sm font-medium text-foreground"
            data-ocid="month-label"
          >
            {formatMonthLabel(viewYear, viewMonth)}
          </span>
          <button
            type="button"
            aria-label="Next month"
            onClick={nextMonth}
            disabled={isCurrentMonth}
            className={cn(
              "p-1 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isCurrentMonth
                ? "opacity-30 cursor-not-allowed"
                : "hover:bg-muted",
            )}
            data-ocid="month-next-btn"
          >
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>

        {/* Period summary cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-card border border-border rounded-xl p-4">
            <div className="flex items-center gap-1.5 mb-1">
              <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-xs text-muted-foreground font-medium">
                Income
              </span>
            </div>
            <p
              className="text-xl font-display font-bold tabular-nums text-emerald-400"
              data-ocid="period-income"
            >
              {formatCurrency(totalIncome, symbol)}
            </p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <div className="flex items-center gap-1.5 mb-1">
              <TrendingDown className="h-3.5 w-3.5 text-rose-400" />
              <span className="text-xs text-muted-foreground font-medium">
                Expenses
              </span>
            </div>
            <p
              className="text-xl font-display font-bold tabular-nums text-rose-400"
              data-ocid="period-expenses"
            >
              {formatCurrency(totalExpense, symbol)}
            </p>
          </div>
        </div>

        {/* Transactions list */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border">
            <h2 className="text-sm font-semibold text-foreground">
              Transactions
            </h2>
            <span className="text-xs text-muted-foreground">
              {walletTransactions.length} this month
            </span>
          </div>

          {txLoading ? (
            <div className="p-4 space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3">
                  <Skeleton className="h-9 w-9 rounded-xl" />
                  <div className="flex-1 space-y-1.5">
                    <Skeleton className="h-3.5 w-32 rounded" />
                    <Skeleton className="h-3 w-20 rounded" />
                  </div>
                  <Skeleton className="h-4 w-16 rounded" />
                </div>
              ))}
            </div>
          ) : walletTransactions.length === 0 ? (
            <div
              className="flex flex-col items-center gap-2 py-10 text-center"
              data-ocid="tx-empty-state"
            >
              <p className="text-sm text-muted-foreground">
                No transactions for {formatMonthLabel(viewYear, viewMonth)}.
              </p>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setEditTx(undefined);
                  setTxFormOpen(true);
                }}
                className="gap-1.5 mt-1"
                data-ocid="empty-add-tx-btn"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Transaction
              </Button>
            </div>
          ) : (
            <div className="px-3 py-1" data-ocid="tx-list">
              <AnimatePresence initial={false}>
                {walletTransactions.map((tx, i) => (
                  <div key={String(tx.id)}>
                    {i > 0 && <Separator className="bg-border/50 my-0" />}
                    <TxRow
                      tx={tx}
                      symbol={symbol}
                      onEdit={openEditTx}
                      onDelete={(t) => setDeleteTxTarget(t)}
                    />
                  </div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {wallet.createdAt && (
          <p className="text-xs text-muted-foreground text-center">
            Wallet created {formatDate(wallet.createdAt)}
          </p>
        )}
      </div>

      {/* FAB */}
      <button
        type="button"
        aria-label="Add transaction"
        data-ocid="wallet-add-tx-fab"
        onClick={() => {
          setEditTx(undefined);
          setTxFormOpen(true);
        }}
        className="fixed bottom-24 right-5 h-14 w-14 rounded-2xl bg-primary text-primary-foreground shadow-elevated flex items-center justify-center transition-smooth hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring z-40"
      >
        <Plus className="h-6 w-6" />
      </button>

      {/* Transaction form */}
      <TransactionForm
        open={txFormOpen}
        onOpenChange={(open) => {
          if (!open) setEditTx(undefined);
          setTxFormOpen(open);
        }}
        defaultWalletId={wallet.id}
        editTransaction={editTx}
      />

      {/* Edit wallet dialog */}
      {editOpen && (
        <EditWalletDialog
          wallet={wallet}
          open={editOpen}
          onOpenChange={setEditOpen}
        />
      )}

      {/* Delete wallet confirm */}
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent
          className="bg-card border-border"
          data-ocid="delete-wallet-dialog"
        >
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display">
              Delete "{wallet.name}"?
            </AlertDialogTitle>
            <AlertDialogDescription>
              {txCount > 0
                ? `This wallet has ${txCount} transaction${txCount !== 1 ? "s" : ""}. You must delete all transactions before deleting the wallet.`
                : "This action cannot be undone. The wallet and all its data will be permanently removed."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="delete-wallet-cancel">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteWallet}
              disabled={txCount > 0}
              data-ocid="delete-wallet-confirm"
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete Wallet
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete transaction confirm */}
      <AlertDialog
        open={!!deleteTxTarget}
        onOpenChange={(open) => !open && setDeleteTxTarget(null)}
      >
        <AlertDialogContent
          className="bg-card border-border"
          data-ocid="delete-tx-dialog"
        >
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display">
              Delete transaction?
            </AlertDialogTitle>
            <AlertDialogDescription>
              {deleteTxTarget?.note
                ? `"${deleteTxTarget.note}" — ${formatCurrency(deleteTxTarget.amount, symbol)}`
                : `${formatCurrency(deleteTxTarget?.amount ?? 0n, symbol)} transaction`}{" "}
              will be permanently removed and the wallet balance will be
              adjusted.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="delete-tx-cancel">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteTx}
              data-ocid="delete-tx-confirm"
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div>
      <div className="bg-card border-b border-border px-4 pt-4 pb-5 space-y-3">
        <Skeleton className="h-1 w-full" />
        <div className="flex items-center gap-3">
          <Skeleton className="h-8 w-8 rounded-lg" />
          <Skeleton className="h-5 w-32 rounded" />
        </div>
        <Skeleton className="h-9 w-40 rounded" />
        <Skeleton className="h-3 w-24 rounded" />
      </div>
      <div className="p-4 space-y-4">
        <Skeleton className="h-10 w-full rounded-xl" />
        <div className="grid grid-cols-2 gap-3">
          <Skeleton className="h-20 rounded-xl" />
          <Skeleton className="h-20 rounded-xl" />
        </div>
        <Skeleton className="h-48 rounded-2xl" />
      </div>
    </div>
  );
}
