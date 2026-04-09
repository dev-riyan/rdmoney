import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import TxTypes "../types/transactions";
import TxLib "../lib/transactions";

mixin (
  transactionsMap : Map.Map<Principal, List.List<TxTypes.TransactionInternal>>,
  nextTransactionIdMap : Map.Map<Principal, Nat>,
) {
  func getOrCreateTransactions(caller : Principal) : List.List<TxTypes.TransactionInternal> {
    switch (transactionsMap.get(caller)) {
      case (?list) { list };
      case null {
        let list = List.empty<TxTypes.TransactionInternal>();
        transactionsMap.add(caller, list);
        list;
      };
    };
  };

  func getNextTransactionId(caller : Principal) : Nat {
    switch (nextTransactionIdMap.get(caller)) {
      case (?n) { n };
      case null { 1 };
    };
  };

  public shared ({ caller }) func createTransaction(args : TxTypes.CreateTransactionArgs) : async TxTypes.Transaction {
    let txs = getOrCreateTransactions(caller);
    let nextId = getNextTransactionId(caller);
    let tx = TxLib.create(txs, nextId, args);
    nextTransactionIdMap.add(caller, nextId + 1);
    TxLib.toView(tx);
  };

  public shared query ({ caller }) func getTransactions(filter : ?TxTypes.TransactionFilter) : async [TxTypes.Transaction] {
    let txs = switch (transactionsMap.get(caller)) {
      case (?list) { list };
      case null { List.empty<TxTypes.TransactionInternal>() };
    };
    TxLib.getAll(txs, filter);
  };

  public shared query ({ caller }) func getTransactionsForCurrentMonth() : async [TxTypes.Transaction] {
    let txs = switch (transactionsMap.get(caller)) {
      case (?list) { list };
      case null { List.empty<TxTypes.TransactionInternal>() };
    };
    TxLib.getCurrentMonth(txs);
  };

  public shared ({ caller }) func updateTransaction(args : TxTypes.UpdateTransactionArgs) : async Bool {
    let txs = getOrCreateTransactions(caller);
    TxLib.update(txs, args);
  };

  public shared ({ caller }) func deleteTransaction(id : TxTypes.TransactionId) : async Bool {
    let txs = getOrCreateTransactions(caller);
    TxLib.delete(txs, id);
  };
};
