import { useQuery } from "@tanstack/react-query";
import { useActor } from "@caffeineai/core-infrastructure";
import { createActor } from "../backend";
import type { TransactionFilter, MonthKey } from "../types";

function useBackendActor() {
  return useActor(createActor);
}

export function useWallets() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["wallets"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getWallets();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCategories() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCategories();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTransactions(filter: TransactionFilter | null = null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["transactions", filter],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTransactions(filter);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTransactionsCurrentMonth() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["transactions", "current-month"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTransactionsForCurrentMonth();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBudgets(month: MonthKey) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["budgets", month],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getBudgetsForMonth(month);
    },
    enabled: !!actor && !isFetching && !!month,
  });
}

export function usePreferences() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["preferences"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getPreferences();
    },
    enabled: !!actor && !isFetching,
  });
}
