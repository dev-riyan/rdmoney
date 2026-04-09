import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useCategories, useWallets } from "../lib/backend";
import { useCreateTransaction, useUpdateTransaction } from "../lib/mutations";
import { useStore } from "../lib/store";
import { dateToTimestamp, todayISO } from "../lib/utils";
import type {
  CreateTransactionArgs,
  Transaction,
  UpdateTransactionArgs,
} from "../types";

interface TransactionFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultWalletId?: bigint;
  editTransaction?: Transaction;
}

interface FormValues {
  amount: string;
  type: "income" | "expense";
  categoryId: string;
  walletId: string;
  date: string;
  note: string;
}

export function TransactionForm({
  open,
  onOpenChange,
  defaultWalletId,
  editTransaction,
}: TransactionFormProps) {
  const { data: wallets = [] } = useWallets();
  const { data: categories = [] } = useCategories();
  const createTx = useCreateTransaction();
  const updateTx = useUpdateTransaction();
  const { currencySymbol } = useStore();

  const isEditing = !!editTransaction;

  const defaultType = editTransaction
    ? (editTransaction.transactionType as "income" | "expense")
    : "expense";

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      amount: editTransaction
        ? (Number(editTransaction.amount) / 100).toFixed(2)
        : "",
      type: defaultType,
      categoryId: editTransaction ? String(editTransaction.categoryId) : "",
      walletId: editTransaction
        ? String(editTransaction.walletId)
        : defaultWalletId
          ? String(defaultWalletId)
          : "",
      date: editTransaction
        ? new Date(Number(editTransaction.date / 1_000_000n))
            .toISOString()
            .slice(0, 10)
        : todayISO(),
      note: editTransaction?.note ?? "",
    },
  });

  const selectedType = watch("type");

  const filteredCategories = categories.filter(
    (c) => c.categoryType === selectedType || c.categoryType === "both",
  );

  async function onSubmit(values: FormValues) {
    if (!values.categoryId) return;
    const amountCents = BigInt(
      Math.round(Number.parseFloat(values.amount) * 100),
    );
    const timestamp = dateToTimestamp(new Date(values.date));

    try {
      if (isEditing && editTransaction) {
        const args: UpdateTransactionArgs = {
          id: editTransaction.id,
          categoryId: BigInt(values.categoryId),
          walletId: BigInt(values.walletId),
          transactionType: values.type,
          amount: amountCents,
          date: timestamp,
          note: values.note || undefined,
        };
        await updateTx.mutateAsync(args);
        toast.success("Transaction updated");
      } else {
        const args: CreateTransactionArgs = {
          categoryId: BigInt(values.categoryId),
          walletId: BigInt(values.walletId),
          transactionType: values.type,
          amount: amountCents,
          date: timestamp,
          note: values.note || undefined,
        };
        await createTx.mutateAsync(args);
        toast.success("Transaction saved");
      }
      reset();
      onOpenChange(false);
    } catch {
      toast.error("Failed to save transaction");
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-md bg-card border-border"
        data-ocid="transaction-form-modal"
      >
        <DialogHeader>
          <DialogTitle className="font-display">
            {isEditing ? "Edit Transaction" : "Add Transaction"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-2">
          {/* Type toggle */}
          <fieldset className="flex rounded-lg overflow-hidden border border-border">
            <legend className="sr-only">Transaction type</legend>
            {(["expense", "income"] as const).map((t) => (
              <button
                key={t}
                type="button"
                data-ocid={`type-toggle-${t}`}
                onClick={() => setValue("type", t)}
                className={cn(
                  "flex-1 py-2 text-sm font-medium transition-colors duration-150",
                  selectedType === t
                    ? t === "expense"
                      ? "bg-rose-500/20 text-rose-400 border-rose-500/40"
                      : "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted",
                )}
              >
                {t === "expense" ? "− Expense" : "+ Income"}
              </button>
            ))}
          </fieldset>

          {/* Amount */}
          <div className="space-y-1.5">
            <Label htmlFor="amount">Amount ({currencySymbol})</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              min="0.01"
              placeholder="0.00"
              data-ocid="tx-amount-input"
              className="font-mono tabular-nums text-lg"
              {...register("amount", {
                required: "Amount is required",
                min: { value: 0.01, message: "Must be greater than 0" },
              })}
            />
            {errors.amount && (
              <p className="text-xs text-destructive">
                {errors.amount.message}
              </p>
            )}
          </div>

          {/* Category */}
          <div className="space-y-1.5">
            <Label>Category</Label>
            <input
              type="hidden"
              {...register("categoryId", { required: "Category is required" })}
            />
            <Select
              value={watch("categoryId")}
              onValueChange={(v) =>
                setValue("categoryId", v, { shouldValidate: true })
              }
            >
              <SelectTrigger data-ocid="tx-category-select">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {filteredCategories.length === 0 && (
                  <SelectItem value="__none__" disabled>
                    No categories yet
                  </SelectItem>
                )}
                {filteredCategories.map((cat) => (
                  <SelectItem key={String(cat.id)} value={String(cat.id)}>
                    <span className="flex items-center gap-2">
                      {cat.icon && <span>{cat.icon}</span>}
                      {cat.name}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.categoryId && (
              <p className="text-xs text-destructive">
                {errors.categoryId.message}
              </p>
            )}
          </div>

          {/* Wallet */}
          <div className="space-y-1.5">
            <Label>Wallet</Label>
            <Select
              value={watch("walletId")}
              onValueChange={(v) => setValue("walletId", v)}
            >
              <SelectTrigger data-ocid="tx-wallet-select">
                <SelectValue placeholder="Select wallet" />
              </SelectTrigger>
              <SelectContent>
                {wallets.map((w) => (
                  <SelectItem key={String(w.id)} value={String(w.id)}>
                    {w.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Date */}
          <div className="space-y-1.5">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              data-ocid="tx-date-input"
              {...register("date", { required: "Date is required" })}
            />
          </div>

          {/* Note */}
          <div className="space-y-1.5">
            <Label htmlFor="note">Note (optional)</Label>
            <Textarea
              id="note"
              placeholder="Add a note..."
              rows={2}
              data-ocid="tx-note-input"
              className="resize-none"
              {...register("note")}
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => {
                reset();
                onOpenChange(false);
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={isSubmitting}
              data-ocid="tx-submit-btn"
            >
              {isSubmitting ? "Saving…" : isEditing ? "Update" : "Save"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
