import Common "common";
import Wallets "wallets";
import Categories "categories";

module {
  public type TransactionId = Nat;

  public type TransactionInternal = {
    id : TransactionId;
    var walletId : Wallets.WalletId;
    var categoryId : Categories.CategoryId;
    var amount : Int; // in cents
    var transactionType : Text; // "expense" | "income"
    var date : Common.Timestamp;
    var note : ?Text;
    createdAt : Common.Timestamp;
  };

  public type Transaction = {
    id : TransactionId;
    walletId : Wallets.WalletId;
    categoryId : Categories.CategoryId;
    amount : Int;
    transactionType : Text;
    date : Common.Timestamp;
    note : ?Text;
    createdAt : Common.Timestamp;
  };

  public type CreateTransactionArgs = {
    walletId : Wallets.WalletId;
    categoryId : Categories.CategoryId;
    amount : Int;
    transactionType : Text;
    date : Common.Timestamp;
    note : ?Text;
  };

  public type UpdateTransactionArgs = {
    id : TransactionId;
    walletId : Wallets.WalletId;
    categoryId : Categories.CategoryId;
    amount : Int;
    transactionType : Text;
    date : Common.Timestamp;
    note : ?Text;
  };

  public type TransactionFilter = {
    walletId : ?Wallets.WalletId;
    categoryId : ?Categories.CategoryId;
    fromDate : ?Common.Timestamp;
    toDate : ?Common.Timestamp;
  };
};
