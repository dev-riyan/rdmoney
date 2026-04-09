import type { backendInterface, Category, Transaction, Wallet, Budget, PreferencesView, Variant_ok_hasTransactions } from "../backend";

const now = BigInt(Date.now()) * BigInt(1_000_000);
const oneDay = BigInt(86400) * BigInt(1_000_000_000);

const mockCategories: Category[] = [
  { id: BigInt(1), name: "Food & Dining", categoryType: "expense", icon: "🍔", color: "#f97316", createdAt: now },
  { id: BigInt(2), name: "Transport", categoryType: "expense", icon: "🚗", color: "#3b82f6", createdAt: now },
  { id: BigInt(3), name: "Shopping", categoryType: "expense", icon: "🛍️", color: "#a855f7", createdAt: now },
  { id: BigInt(4), name: "Entertainment", categoryType: "expense", icon: "🎬", color: "#ec4899", createdAt: now },
  { id: BigInt(5), name: "Salary", categoryType: "income", icon: "💰", color: "#22c55e", createdAt: now },
  { id: BigInt(6), name: "Utilities", categoryType: "expense", icon: "⚡", color: "#eab308", createdAt: now },
];

const mockWallets: Wallet[] = [
  { id: BigInt(1), name: "Cash", walletType: "cash", initialBalance: BigInt(50000), currentBalance: BigInt(12450), color: "#22c55e", createdAt: now },
  { id: BigInt(2), name: "SBI Bank", walletType: "bank", initialBalance: BigInt(200000), currentBalance: BigInt(185320), color: "#3b82f6", createdAt: now },
  { id: BigInt(3), name: "HDFC Credit Card", walletType: "credit_card", initialBalance: BigInt(0), currentBalance: BigInt(-8750), color: "#a855f7", createdAt: now },
  { id: BigInt(4), name: "Savings", walletType: "savings", initialBalance: BigInt(100000), currentBalance: BigInt(107500), color: "#f97316", createdAt: now },
];

const mockTransactions: Transaction[] = [
  { id: BigInt(1), categoryId: BigInt(1), walletId: BigInt(1), transactionType: "expense", amount: BigInt(450), date: now - oneDay, note: "Lunch at restaurant", createdAt: now - oneDay },
  { id: BigInt(2), categoryId: BigInt(2), walletId: BigInt(2), transactionType: "expense", amount: BigInt(200), date: now - oneDay * BigInt(2), note: "Uber ride", createdAt: now - oneDay * BigInt(2) },
  { id: BigInt(3), categoryId: BigInt(5), walletId: BigInt(2), transactionType: "income", amount: BigInt(85000), date: now - oneDay * BigInt(5), note: "Monthly salary", createdAt: now - oneDay * BigInt(5) },
  { id: BigInt(4), categoryId: BigInt(3), walletId: BigInt(3), transactionType: "expense", amount: BigInt(3200), date: now - oneDay * BigInt(3), note: "Amazon purchase", createdAt: now - oneDay * BigInt(3) },
  { id: BigInt(5), categoryId: BigInt(4), walletId: BigInt(2), transactionType: "expense", amount: BigInt(899), date: now - oneDay * BigInt(4), note: "Netflix subscription", createdAt: now - oneDay * BigInt(4) },
  { id: BigInt(6), categoryId: BigInt(6), walletId: BigInt(2), transactionType: "expense", amount: BigInt(1800), date: now - oneDay * BigInt(6), note: "Electricity bill", createdAt: now - oneDay * BigInt(6) },
  { id: BigInt(7), categoryId: BigInt(1), walletId: BigInt(1), transactionType: "expense", amount: BigInt(320), date: now - oneDay * BigInt(7), note: "Grocery shopping", createdAt: now - oneDay * BigInt(7) },
  { id: BigInt(8), categoryId: BigInt(2), walletId: BigInt(1), transactionType: "expense", amount: BigInt(150), date: now - oneDay * BigInt(8), note: "Metro pass", createdAt: now - oneDay * BigInt(8) },
];

const mockBudgets: Budget[] = [
  { id: BigInt(1), categoryId: BigInt(1), month: "2026-04", monthlyLimit: BigInt(8000), spent: BigInt(6200), createdAt: now },
  { id: BigInt(2), categoryId: BigInt(2), month: "2026-04", monthlyLimit: BigInt(3000), spent: BigInt(2100), createdAt: now },
  { id: BigInt(3), categoryId: BigInt(3), month: "2026-04", monthlyLimit: BigInt(5000), spent: BigInt(4900), createdAt: now },
  { id: BigInt(4), categoryId: BigInt(4), month: "2026-04", monthlyLimit: BigInt(2000), spent: BigInt(899), createdAt: now },
  { id: BigInt(5), month: "2026-04", monthlyLimit: BigInt(30000), spent: BigInt(14549), createdAt: now },
];

const mockPreferences: PreferencesView = {
  currencySymbol: "₹",
  onboardingComplete: true,
  accentColor: "#6366f1",
  darkMode: true,
};

export const mockBackend: backendInterface = {
  createCategory: async (args) => ({ id: BigInt(Date.now()), ...args, createdAt: now }),
  createTransaction: async (args) => ({ id: BigInt(Date.now()), ...args, createdAt: now }),
  createWallet: async (args) => ({ id: BigInt(Date.now()), name: args.name, walletType: args.walletType, color: args.color, initialBalance: args.balance, currentBalance: args.balance, createdAt: now }),
  deleteBudget: async () => true,
  deleteCategory: async () => true,
  deleteTransaction: async () => true,
  deleteWallet: async () => "ok" as unknown as Variant_ok_hasTransactions,
  getBudgetsForMonth: async () => mockBudgets,
  getCategories: async () => mockCategories,
  getPreferences: async () => mockPreferences,
  getTransactions: async () => mockTransactions,
  getTransactionsForCurrentMonth: async () => mockTransactions,
  getWallets: async () => mockWallets,
  setCategoryBudget: async (args) => ({ id: BigInt(Date.now()), categoryId: args.categoryId, month: args.month, monthlyLimit: args.monthlyLimit, spent: BigInt(0), createdAt: now }),
  setGlobalBudget: async (args) => ({ id: BigInt(Date.now()), month: args.month, monthlyLimit: args.monthlyLimit, spent: BigInt(0), createdAt: now }),
  updateCategory: async () => true,
  updatePreferences: async () => undefined,
  updateTransaction: async () => true,
  updateWallet: async () => true,
};
