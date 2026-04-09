import Common "common";
import Categories "categories";

module {
  public type BudgetId = Nat;

  public type BudgetInternal = {
    id : BudgetId;
    var categoryId : ?Categories.CategoryId; // null = global budget
    var monthlyLimit : Int; // in cents
    var month : Common.MonthKey;
    createdAt : Common.Timestamp;
  };

  public type Budget = {
    id : BudgetId;
    categoryId : ?Categories.CategoryId;
    monthlyLimit : Int;
    month : Common.MonthKey;
    spent : Int; // computed: sum of expenses for this category in this month
    createdAt : Common.Timestamp;
  };

  public type SetCategoryBudgetArgs = {
    categoryId : Categories.CategoryId;
    monthlyLimit : Int;
    month : Common.MonthKey;
  };

  public type SetGlobalBudgetArgs = {
    monthlyLimit : Int;
    month : Common.MonthKey;
  };
};
