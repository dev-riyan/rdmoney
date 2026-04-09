import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface TransactionFilter {
    categoryId?: CategoryId;
    toDate?: Timestamp;
    fromDate?: Timestamp;
    walletId?: WalletId;
}
export interface Category {
    id: CategoryId;
    categoryType: string;
    icon?: string;
    name: string;
    createdAt: Timestamp;
    color: string;
}
export type Timestamp = bigint;
export type BudgetId = bigint;
export interface CreateTransactionArgs {
    categoryId: CategoryId;
    transactionType: string;
    date: Timestamp;
    note?: string;
    amount: bigint;
    walletId: WalletId;
}
export interface Budget {
    id: BudgetId;
    categoryId?: CategoryId;
    month: MonthKey;
    monthlyLimit: bigint;
    createdAt: Timestamp;
    spent: bigint;
}
export interface UpdateTransactionArgs {
    id: TransactionId;
    categoryId: CategoryId;
    transactionType: string;
    date: Timestamp;
    note?: string;
    amount: bigint;
    walletId: WalletId;
}
export interface SetGlobalBudgetArgs {
    month: MonthKey;
    monthlyLimit: bigint;
}
export interface UpdatePreferencesArgs {
    currencySymbol: string;
    onboardingComplete: boolean;
    accentColor: string;
    darkMode: boolean;
}
export interface Transaction {
    id: TransactionId;
    categoryId: CategoryId;
    transactionType: string;
    date: Timestamp;
    note?: string;
    createdAt: Timestamp;
    amount: bigint;
    walletId: WalletId;
}
export interface PreferencesView {
    currencySymbol: string;
    onboardingComplete: boolean;
    accentColor: string;
    darkMode: boolean;
}
export interface Wallet {
    id: WalletId;
    initialBalance: bigint;
    currentBalance: bigint;
    name: string;
    createdAt: Timestamp;
    color?: string;
    walletType: string;
}
export type TransactionId = bigint;
export interface UpdateWalletArgs {
    id: WalletId;
    name: string;
    color?: string;
    walletType: string;
}
export interface CreateWalletArgs {
    balance: bigint;
    name: string;
    color?: string;
    walletType: string;
}
export type CategoryId = bigint;
export type WalletId = bigint;
export interface UpdateCategoryArgs {
    id: CategoryId;
    categoryType: string;
    icon?: string;
    name: string;
    color: string;
}
export interface SetCategoryBudgetArgs {
    categoryId: CategoryId;
    month: MonthKey;
    monthlyLimit: bigint;
}
export interface CreateCategoryArgs {
    categoryType: string;
    icon?: string;
    name: string;
    color: string;
}
export type MonthKey = string;
export enum Variant_ok_hasTransactions {
    ok = "ok",
    hasTransactions = "hasTransactions"
}
export interface backendInterface {
    createCategory(args: CreateCategoryArgs): Promise<Category>;
    createTransaction(args: CreateTransactionArgs): Promise<Transaction>;
    createWallet(args: CreateWalletArgs): Promise<Wallet>;
    deleteBudget(id: BudgetId): Promise<boolean>;
    deleteCategory(id: CategoryId): Promise<boolean>;
    deleteTransaction(id: TransactionId): Promise<boolean>;
    deleteWallet(id: WalletId): Promise<Variant_ok_hasTransactions>;
    getBudgetsForMonth(month: MonthKey): Promise<Array<Budget>>;
    getCategories(): Promise<Array<Category>>;
    getPreferences(): Promise<PreferencesView>;
    getTransactions(filter: TransactionFilter | null): Promise<Array<Transaction>>;
    getTransactionsForCurrentMonth(): Promise<Array<Transaction>>;
    getWallets(): Promise<Array<Wallet>>;
    setCategoryBudget(args: SetCategoryBudgetArgs): Promise<Budget>;
    setGlobalBudget(args: SetGlobalBudgetArgs): Promise<Budget>;
    updateCategory(args: UpdateCategoryArgs): Promise<boolean>;
    updatePreferences(args: UpdatePreferencesArgs): Promise<void>;
    updateTransaction(args: UpdateTransactionArgs): Promise<boolean>;
    updateWallet(args: UpdateWalletArgs): Promise<boolean>;
}
