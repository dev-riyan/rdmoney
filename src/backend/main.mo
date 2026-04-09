import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import WalletTypes "types/wallets";
import CategoryTypes "types/categories";
import TxTypes "types/transactions";
import BudgetTypes "types/budgets";
import PrefTypes "types/preferences";
import WalletsApi "mixins/wallets-api";
import CategoriesApi "mixins/categories-api";
import TransactionsApi "mixins/transactions-api";
import BudgetsApi "mixins/budgets-api";
import PreferencesApi "mixins/preferences-api";

actor {
  // Per-user state maps (keyed by caller Principal)
  let walletsMap = Map.empty<Principal, List.List<WalletTypes.WalletInternal>>();
  let categoriesMap = Map.empty<Principal, List.List<CategoryTypes.CategoryInternal>>();
  let transactionsMap = Map.empty<Principal, List.List<TxTypes.TransactionInternal>>();
  let budgetsMap = Map.empty<Principal, List.List<BudgetTypes.BudgetInternal>>();
  let prefsMap = Map.empty<Principal, PrefTypes.Preferences>();

  // Per-user ID counters
  let nextWalletIdMap = Map.empty<Principal, Nat>();
  let nextCategoryIdMap = Map.empty<Principal, Nat>();
  let nextTransactionIdMap = Map.empty<Principal, Nat>();
  let nextBudgetIdMap = Map.empty<Principal, Nat>();

  include WalletsApi(walletsMap, transactionsMap, nextWalletIdMap, categoriesMap, nextCategoryIdMap);
  include CategoriesApi(categoriesMap, transactionsMap, nextCategoryIdMap);
  include TransactionsApi(transactionsMap, nextTransactionIdMap);
  include BudgetsApi(budgetsMap, transactionsMap, nextBudgetIdMap);
  include PreferencesApi(prefsMap);
};
