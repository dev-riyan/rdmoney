import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import WalletTypes "../types/wallets";
import CategoryTypes "../types/categories";
import TxTypes "../types/transactions";
import WalletLib "../lib/wallets";
import CatLib "../lib/categories";

mixin (
  walletsMap : Map.Map<Principal, List.List<WalletTypes.WalletInternal>>,
  transactionsMap : Map.Map<Principal, List.List<TxTypes.TransactionInternal>>,
  nextWalletIdMap : Map.Map<Principal, Nat>,
  categoriesMap : Map.Map<Principal, List.List<CategoryTypes.CategoryInternal>>,
  nextCategoryIdMap : Map.Map<Principal, Nat>,
) {
  // update helpers — allowed to mutate maps
  func getOrCreateWallets(caller : Principal) : List.List<WalletTypes.WalletInternal> {
    switch (walletsMap.get(caller)) {
      case (?list) { list };
      case null {
        let list = List.empty<WalletTypes.WalletInternal>();
        walletsMap.add(caller, list);
        list;
      };
    };
  };

  func getOrCreateWalletTransactions(caller : Principal) : List.List<TxTypes.TransactionInternal> {
    switch (transactionsMap.get(caller)) {
      case (?list) { list };
      case null {
        let list = List.empty<TxTypes.TransactionInternal>();
        transactionsMap.add(caller, list);
        list;
      };
    };
  };

  func getNextWalletId(caller : Principal) : Nat {
    switch (nextWalletIdMap.get(caller)) {
      case (?n) { n };
      case null { 1 };
    };
  };

  func ensureDefaultCategories(caller : Principal) {
    let cats = switch (categoriesMap.get(caller)) {
      case (?list) { list };
      case null {
        let list = List.empty<CategoryTypes.CategoryInternal>();
        categoriesMap.add(caller, list);
        list;
      };
    };
    if (cats.isEmpty()) {
      let nextCatId = switch (nextCategoryIdMap.get(caller)) {
        case (?n) { n };
        case null { 1 };
      };
      let newNextId = CatLib.seedDefaults(cats, nextCatId);
      nextCategoryIdMap.add(caller, newNextId);
    };
  };

  public shared ({ caller }) func createWallet(args : WalletTypes.CreateWalletArgs) : async WalletTypes.Wallet {
    ensureDefaultCategories(caller);
    let wallets = getOrCreateWallets(caller);
    let txs = getOrCreateWalletTransactions(caller);
    let nextId = getNextWalletId(caller);
    let wallet = WalletLib.create(wallets, nextId, args);
    nextWalletIdMap.add(caller, nextId + 1);
    WalletLib.toView(wallet, WalletLib.computeBalance(wallet, txs));
  };

  public shared query ({ caller }) func getWallets() : async [WalletTypes.Wallet] {
    let wallets = switch (walletsMap.get(caller)) {
      case (?list) { list };
      case null { List.empty<WalletTypes.WalletInternal>() };
    };
    let txs = switch (transactionsMap.get(caller)) {
      case (?list) { list };
      case null { List.empty<TxTypes.TransactionInternal>() };
    };
    WalletLib.getAll(wallets, txs);
  };

  public shared ({ caller }) func updateWallet(args : WalletTypes.UpdateWalletArgs) : async Bool {
    let wallets = getOrCreateWallets(caller);
    WalletLib.update(wallets, args);
  };

  public shared ({ caller }) func deleteWallet(id : WalletTypes.WalletId) : async { #ok; #hasTransactions } {
    let wallets = getOrCreateWallets(caller);
    let txs = getOrCreateWalletTransactions(caller);
    WalletLib.delete(wallets, txs, id);
  };
};
