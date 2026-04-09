import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/categories";
import TxTypes "../types/transactions";

module {
  public func create(
    categories : List.List<Types.CategoryInternal>,
    nextId : Nat,
    args : Types.CreateCategoryArgs,
  ) : Types.CategoryInternal {
    let cat : Types.CategoryInternal = {
      id = nextId;
      var name = args.name;
      var categoryType = args.categoryType;
      var color = args.color;
      var icon = args.icon;
      createdAt = Time.now();
    };
    categories.add(cat);
    cat;
  };

  public func toView(category : Types.CategoryInternal) : Types.Category {
    {
      id = category.id;
      name = category.name;
      categoryType = category.categoryType;
      color = category.color;
      icon = category.icon;
      createdAt = category.createdAt;
    };
  };

  public func getAll(
    categories : List.List<Types.CategoryInternal>,
  ) : [Types.Category] {
    categories.map<Types.CategoryInternal, Types.Category>(func(c) {
      toView(c);
    }).toArray();
  };

  public func update(
    categories : List.List<Types.CategoryInternal>,
    args : Types.UpdateCategoryArgs,
  ) : Bool {
    var found = false;
    categories.mapInPlace(func(c) {
      if (c.id == args.id) {
        c.name := args.name;
        c.categoryType := args.categoryType;
        c.color := args.color;
        c.icon := args.icon;
        found := true;
        c;
      } else { c };
    });
    found;
  };

  public func delete(
    categories : List.List<Types.CategoryInternal>,
    transactions : List.List<TxTypes.TransactionInternal>,
    id : Types.CategoryId,
  ) : { #ok; #hasTransactions } {
    let hasTx = transactions.any(func(tx) { tx.categoryId == id });
    if (hasTx) { return #hasTransactions };
    let filtered = categories.filter(func(c) { c.id != id });
    categories.clear();
    categories.append(filtered);
    #ok;
  };

  public func seedDefaults(
    categories : List.List<Types.CategoryInternal>,
    nextId : Nat,
  ) : Nat {
    let defaults : [(Text, Text, Text)] = [
      ("Food", "expense", "#FF6B6B"),
      ("Transport", "expense", "#4ECDC4"),
      ("Shopping", "expense", "#45B7D1"),
      ("Health", "expense", "#96CEB4"),
      ("Entertainment", "expense", "#FFEAA7"),
    ];
    var id = nextId;
    defaults.forEach(func((name, catType, color)) {
      let cat : Types.CategoryInternal = {
        id;
        var name;
        var categoryType = catType;
        var color;
        var icon = null;
        createdAt = Time.now();
      };
      categories.add(cat);
      id += 1;
    });
    id;
  };
};
