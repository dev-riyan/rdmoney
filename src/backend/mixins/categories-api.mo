import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import CategoryTypes "../types/categories";
import TxTypes "../types/transactions";
import CatLib "../lib/categories";

mixin (
  categoriesMap : Map.Map<Principal, List.List<CategoryTypes.CategoryInternal>>,
  transactionsMap : Map.Map<Principal, List.List<TxTypes.TransactionInternal>>,
  nextCategoryIdMap : Map.Map<Principal, Nat>,
) {
  func getOrCreateCategories(caller : Principal) : List.List<CategoryTypes.CategoryInternal> {
    switch (categoriesMap.get(caller)) {
      case (?list) { list };
      case null {
        let list = List.empty<CategoryTypes.CategoryInternal>();
        categoriesMap.add(caller, list);
        list;
      };
    };
  };

  func getOrCreateCatTransactions(caller : Principal) : List.List<TxTypes.TransactionInternal> {
    switch (transactionsMap.get(caller)) {
      case (?list) { list };
      case null {
        let list = List.empty<TxTypes.TransactionInternal>();
        transactionsMap.add(caller, list);
        list;
      };
    };
  };

  func getNextCategoryId(caller : Principal) : Nat {
    switch (nextCategoryIdMap.get(caller)) {
      case (?n) { n };
      case null { 1 };
    };
  };

  public shared ({ caller }) func createCategory(args : CategoryTypes.CreateCategoryArgs) : async CategoryTypes.Category {
    let cats = getOrCreateCategories(caller);
    let nextId = getNextCategoryId(caller);
    let cat = CatLib.create(cats, nextId, args);
    nextCategoryIdMap.add(caller, nextId + 1);
    CatLib.toView(cat);
  };

  public shared query ({ caller }) func getCategories() : async [CategoryTypes.Category] {
    let cats = switch (categoriesMap.get(caller)) {
      case (?list) { list };
      case null { List.empty<CategoryTypes.CategoryInternal>() };
    };
    CatLib.getAll(cats);
  };

  public shared ({ caller }) func updateCategory(args : CategoryTypes.UpdateCategoryArgs) : async Bool {
    let cats = getOrCreateCategories(caller);
    CatLib.update(cats, args);
  };

  public shared ({ caller }) func deleteCategory(id : CategoryTypes.CategoryId) : async Bool {
    let cats = getOrCreateCategories(caller);
    let txs = getOrCreateCatTransactions(caller);
    switch (CatLib.delete(cats, txs, id)) {
      case (#ok) { true };
      case (#hasTransactions) { false };
    };
  };
};
