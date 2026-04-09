// Re-export all backend types
export type {
  Wallet,
  WalletId,
  CreateWalletArgs,
  UpdateWalletArgs,
  Category,
  CategoryId,
  CreateCategoryArgs,
  UpdateCategoryArgs,
  Transaction,
  TransactionId,
  CreateTransactionArgs,
  UpdateTransactionArgs,
  TransactionFilter,
  Budget,
  BudgetId,
  SetCategoryBudgetArgs,
  SetGlobalBudgetArgs,
  PreferencesView,
  UpdatePreferencesArgs,
  Timestamp,
  MonthKey,
} from "../backend";

export { Variant_ok_hasTransactions } from "../backend";

export type Period = "day" | "week" | "month" | "year" | "custom";

export interface DateRange {
  from: bigint;
  to: bigint;
}

export type TransactionType = "income" | "expense";

export type WalletType =
  | "cash"
  | "bank"
  | "card"
  | "savings"
  | "investment"
  | "other";
