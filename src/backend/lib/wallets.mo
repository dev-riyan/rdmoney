import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/wallets";
import TxTypes "../types/transactions";

module {
  public func create(
    wallets : List.List<Types.WalletInternal>,
    nextId : Nat,
    args : Types.CreateWalletArgs,
  ) : Types.WalletInternal {
    let wallet : Types.WalletInternal = {
      id = nextId;
      var name = args.name;
      var walletType = args.walletType;
      var initialBalance = args.balance;
      var color = args.color;
      createdAt = Time.now();
    };
    wallets.add(wallet);
    wallet;
  };

  public func computeBalance(
    wallet : Types.WalletInternal,
    transactions : List.List<TxTypes.TransactionInternal>,
  ) : Int {
    var balance : Int = wallet.initialBalance;
    transactions.forEach(func(tx) {
      if (tx.walletId == wallet.id) {
        if (tx.transactionType == "income") {
          balance += tx.amount;
        } else {
          balance -= tx.amount;
        };
      };
    });
    balance;
  };

  public func toView(
    wallet : Types.WalletInternal,
    currentBalance : Int,
  ) : Types.Wallet {
    {
      id = wallet.id;
      name = wallet.name;
      walletType = wallet.walletType;
      initialBalance = wallet.initialBalance;
      currentBalance;
      color = wallet.color;
      createdAt = wallet.createdAt;
    };
  };

  public func getAll(
    wallets : List.List<Types.WalletInternal>,
    transactions : List.List<TxTypes.TransactionInternal>,
  ) : [Types.Wallet] {
    wallets.map<Types.WalletInternal, Types.Wallet>(func(w) {
      let bal = computeBalance(w, transactions);
      toView(w, bal);
    }).toArray();
  };

  public func update(
    wallets : List.List<Types.WalletInternal>,
    args : Types.UpdateWalletArgs,
  ) : Bool {
    var found = false;
    wallets.mapInPlace(func(w) {
      if (w.id == args.id) {
        w.name := args.name;
        w.walletType := args.walletType;
        w.color := args.color;
        found := true;
        w;
      } else { w };
    });
    found;
  };

  public func delete(
    wallets : List.List<Types.WalletInternal>,
    transactions : List.List<TxTypes.TransactionInternal>,
    id : Types.WalletId,
  ) : { #ok; #hasTransactions } {
    let hasTx = transactions.any(func(tx) { tx.walletId == id });
    if (hasTx) { return #hasTransactions };
    let filtered = wallets.filter(func(w) { w.id != id });
    wallets.clear();
    wallets.append(filtered);
    #ok;
  };
};
