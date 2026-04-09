import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/budgets";
import TxTypes "../types/transactions";
import TxLib "transactions";
import Common "../types/common";

module {
  public func toView(
    budget : Types.BudgetInternal,
    transactions : List.List<TxTypes.TransactionInternal>,
  ) : Types.Budget {
    let spent = TxLib.sumForMonth(transactions, budget.categoryId, budget.month, "expense");
    {
      id = budget.id;
      categoryId = budget.categoryId;
      monthlyLimit = budget.monthlyLimit;
      month = budget.month;
      spent;
      createdAt = budget.createdAt;
    };
  };

  public func setCategoryBudget(
    budgets : List.List<Types.BudgetInternal>,
    nextId : Nat,
    args : Types.SetCategoryBudgetArgs,
  ) : Types.BudgetInternal {
    // Upsert: if a budget for this category+month exists, update it
    var existing : ?Types.BudgetInternal = null;
    budgets.mapInPlace(func(b) {
      switch (b.categoryId) {
        case (?cid) {
          if (cid == args.categoryId and b.month == args.month) {
            b.monthlyLimit := args.monthlyLimit;
            existing := ?b;
          };
        };
        case null {};
      };
      b;
    });
    switch (existing) {
      case (?b) { b };
      case null {
        let budget : Types.BudgetInternal = {
          id = nextId;
          var categoryId = ?args.categoryId;
          var monthlyLimit = args.monthlyLimit;
          var month = args.month;
          createdAt = Time.now();
        };
        budgets.add(budget);
        budget;
      };
    };
  };

  public func setGlobalBudget(
    budgets : List.List<Types.BudgetInternal>,
    nextId : Nat,
    args : Types.SetGlobalBudgetArgs,
  ) : Types.BudgetInternal {
    // Upsert: if a global budget for this month exists, update it
    var existing : ?Types.BudgetInternal = null;
    budgets.mapInPlace(func(b) {
      switch (b.categoryId) {
        case null {
          if (b.month == args.month) {
            b.monthlyLimit := args.monthlyLimit;
            existing := ?b;
          };
        };
        case (?_) {};
      };
      b;
    });
    switch (existing) {
      case (?b) { b };
      case null {
        let budget : Types.BudgetInternal = {
          id = nextId;
          var categoryId = null;
          var monthlyLimit = args.monthlyLimit;
          var month = args.month;
          createdAt = Time.now();
        };
        budgets.add(budget);
        budget;
      };
    };
  };

  public func getForMonth(
    budgets : List.List<Types.BudgetInternal>,
    transactions : List.List<TxTypes.TransactionInternal>,
    month : Common.MonthKey,
  ) : [Types.Budget] {
    budgets.filter(func(b) { b.month == month })
      .map<Types.BudgetInternal, Types.Budget>(func(b) {
        toView(b, transactions);
      }).toArray();
  };

  public func delete(
    budgets : List.List<Types.BudgetInternal>,
    id : Types.BudgetId,
  ) : Bool {
    let sizeBefore = budgets.size();
    let filtered = budgets.filter(func(b) { b.id != id });
    budgets.clear();
    budgets.append(filtered);
    budgets.size() < sizeBefore;
  };
};
