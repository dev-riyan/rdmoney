import Common "common";

module {
  public type CategoryId = Nat;

  public type CategoryInternal = {
    id : CategoryId;
    var name : Text;
    var categoryType : Text; // "expense" | "income"
    var color : Text;
    var icon : ?Text;
    createdAt : Common.Timestamp;
  };

  public type Category = {
    id : CategoryId;
    name : Text;
    categoryType : Text;
    color : Text;
    icon : ?Text;
    createdAt : Common.Timestamp;
  };

  public type CreateCategoryArgs = {
    name : Text;
    categoryType : Text;
    color : Text;
    icon : ?Text;
  };

  public type UpdateCategoryArgs = {
    id : CategoryId;
    name : Text;
    categoryType : Text;
    color : Text;
    icon : ?Text;
  };
};
