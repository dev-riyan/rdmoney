import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import BudgetTypes "../types/budgets";
import TxTypes "../types/transactions";
import BudgetLib "../lib/budgets";
import Common "../types/common";

mixin (
  budgetsMap : Map.Map<Principal, List.List<BudgetTypes.BudgetInternal>>,
  transactionsMap : Map.Map<Principal, List.List<TxTypes.TransactionInternal>>,
  nextBudgetIdMap : Map.Map<Principal, Nat>,
) {
  func getOrCreateBudgets(caller : Principal) : List.List<BudgetTypes.BudgetInternal> {
    switch (budgetsMap.get(caller)) {
      case (?list) { list };
      case null {
        let list = List.empty<BudgetTypes.BudgetInternal>();
        budgetsMap.add(caller, list);
        list;
      };
    };
  };

  func getOrCreateBudgetTransactions(caller : Principal) : List.List<TxTypes.TransactionInternal> {
    switch (transactionsMap.get(caller)) {
      case (?list) { list };
      case null {
        let list = List.empty<TxTypes.TransactionInternal>();
        transactionsMap.add(caller, list);
        list;
      };
    };
  };

  func getNextBudgetId(caller : Principal) : Nat {
    switch (nextBudgetIdMap.get(caller)) {
      case (?n) { n };
      case null { 1 };
    };
  };

  public shared ({ caller }) func setCategoryBudget(args : BudgetTypes.SetCategoryBudgetArgs) : async BudgetTypes.Budget {
    let budgets = getOrCreateBudgets(caller);
    let txs = getOrCreateBudgetTransactions(caller);
    let nextId = getNextBudgetId(caller);
    let budget = BudgetLib.setCategoryBudget(budgets, nextId, args);
    if (budget.id == nextId) {
      nextBudgetIdMap.add(caller, nextId + 1);
    };
    BudgetLib.toView(budget, txs);
  };

  public shared ({ caller }) func setGlobalBudget(args : BudgetTypes.SetGlobalBudgetArgs) : async BudgetTypes.Budget {
    let budgets = getOrCreateBudgets(caller);
    let txs = getOrCreateBudgetTransactions(caller);
    let nextId = getNextBudgetId(caller);
    let budget = BudgetLib.setGlobalBudget(budgets, nextId, args);
    if (budget.id == nextId) {
      nextBudgetIdMap.add(caller, nextId + 1);
    };
    BudgetLib.toView(budget, txs);
  };

  public shared query ({ caller }) func getBudgetsForMonth(month : Common.MonthKey) : async [BudgetTypes.Budget] {
    let budgets = switch (budgetsMap.get(caller)) {
      case (?list) { list };
      case null { List.empty<BudgetTypes.BudgetInternal>() };
    };
    let txs = switch (transactionsMap.get(caller)) {
      case (?list) { list };
      case null { List.empty<TxTypes.TransactionInternal>() };
    };
    BudgetLib.getForMonth(budgets, txs, month);
  };

  public shared ({ caller }) func deleteBudget(id : BudgetTypes.BudgetId) : async Bool {
    let budgets = getOrCreateBudgets(caller);
    BudgetLib.delete(budgets, id);
  };
};
