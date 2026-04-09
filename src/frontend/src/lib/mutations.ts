import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  BudgetId,
  CategoryId,
  CreateCategoryArgs,
  CreateTransactionArgs,
  CreateWalletArgs,
  SetCategoryBudgetArgs,
  SetGlobalBudgetArgs,
  TransactionId,
  UpdateCategoryArgs,
  UpdatePreferencesArgs,
  UpdateTransactionArgs,
  UpdateWalletArgs,
  WalletId,
} from "../types";

function useBackendActor() {
  return useActor(createActor);
}

// ── Wallet mutations ─────────────────────────────────────────────────────────
export function useCreateWallet() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: CreateWalletArgs) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createWallet(args);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["wallets"] }),
  });
}

export function useUpdateWallet() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: UpdateWalletArgs) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateWallet(args);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["wallets"] }),
  });
}

export function useDeleteWallet() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: WalletId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteWallet(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["wallets"] });
      qc.invalidateQueries({ queryKey: ["transactions"] });
    },
  });
}

// ── Category mutations ───────────────────────────────────────────────────────
export function useCreateCategory() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: CreateCategoryArgs) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createCategory(args);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["categories"] }),
  });
}

export function useUpdateCategory() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: UpdateCategoryArgs) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateCategory(args);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["categories"] }),
  });
}

export function useDeleteCategory() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: CategoryId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteCategory(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["categories"] });
      qc.invalidateQueries({ queryKey: ["transactions"] });
    },
  });
}

// ── Transaction mutations ────────────────────────────────────────────────────
export function useCreateTransaction() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: CreateTransactionArgs) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createTransaction(args);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["transactions"] });
      qc.invalidateQueries({ queryKey: ["wallets"] });
      qc.invalidateQueries({ queryKey: ["budgets"] });
    },
  });
}

export function useUpdateTransaction() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: UpdateTransactionArgs) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateTransaction(args);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["transactions"] });
      qc.invalidateQueries({ queryKey: ["wallets"] });
      qc.invalidateQueries({ queryKey: ["budgets"] });
    },
  });
}

export function useDeleteTransaction() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: TransactionId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteTransaction(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["transactions"] });
      qc.invalidateQueries({ queryKey: ["wallets"] });
      qc.invalidateQueries({ queryKey: ["budgets"] });
    },
  });
}

// ── Budget mutations ─────────────────────────────────────────────────────────
export function useSetCategoryBudget() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: SetCategoryBudgetArgs) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.setCategoryBudget(args);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["budgets"] }),
  });
}

export function useSetGlobalBudget() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: SetGlobalBudgetArgs) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.setGlobalBudget(args);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["budgets"] }),
  });
}

export function useDeleteBudget() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: BudgetId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteBudget(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["budgets"] }),
  });
}

// ── Preferences mutations ────────────────────────────────────────────────────
export function useUpdatePreferences() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: UpdatePreferencesArgs) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updatePreferences(args);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["preferences"] }),
  });
}
