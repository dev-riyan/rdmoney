import List "mo:core/List";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Types "../types/transactions";
import Common "../types/common";

module {
  // Convert a nanosecond timestamp to a MonthKey like "2026-04"
  func timestampToMonthKey(ts : Common.Timestamp) : Common.MonthKey {
    // ts is nanoseconds since epoch
    let seconds = ts / 1_000_000_000;
    let days = seconds / 86400;
    // Approximate: compute year and month from day count since epoch (1970-01-01)
    // Using the algorithm: https://howardhinnant.github.io/date_algorithms.html
    let z : Int = days + 719468;
    let era : Int = (if (z >= 0) { z } else { z - 146096 }) / 146097;
    let doe : Int = z - era * 146097;
    let yoe : Int = (doe - doe / 1460 + doe / 36524 - doe / 146096) / 365;
    let y : Int = yoe + era * 400;
    let doy : Int = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp : Int = (5 * doy + 2) / 153;
    let m : Int = mp + (if (mp < 10) { 3 } else { -9 });
    let year : Int = y + (if (m <= 2) { 1 } else { 0 });
    let month : Int = m;
    let yText = year.toText();
    let mText = if (month < 10) { "0" # month.toText() } else { month.toText() };
    yText # "-" # mText;
  };

  public func create(
    transactions : List.List<Types.TransactionInternal>,
    nextId : Nat,
    args : Types.CreateTransactionArgs,
  ) : Types.TransactionInternal {
    let now = Time.now();
    let tx : Types.TransactionInternal = {
      id = nextId;
      var walletId = args.walletId;
      var categoryId = args.categoryId;
      var amount = args.amount;
      var transactionType = args.transactionType;
      var date = args.date;
      var note = args.note;
      createdAt = now;
    };
    transactions.add(tx);
    tx;
  };

  public func toView(tx : Types.TransactionInternal) : Types.Transaction {
    {
      id = tx.id;
      walletId = tx.walletId;
      categoryId = tx.categoryId;
      amount = tx.amount;
      transactionType = tx.transactionType;
      date = tx.date;
      note = tx.note;
      createdAt = tx.createdAt;
    };
  };

  public func getAll(
    transactions : List.List<Types.TransactionInternal>,
    filter : ?Types.TransactionFilter,
  ) : [Types.Transaction] {
    switch (filter) {
      case null {
        transactions.map<Types.TransactionInternal, Types.Transaction>(func(tx) {
          toView(tx);
        }).toArray();
      };
      case (?f) {
        transactions.filter(func(tx) {
          let walletMatch = switch (f.walletId) {
            case null { true };
            case (?wid) { tx.walletId == wid };
          };
          let categoryMatch = switch (f.categoryId) {
            case null { true };
            case (?cid) { tx.categoryId == cid };
          };
          let fromMatch = switch (f.fromDate) {
            case null { true };
            case (?from) { tx.date >= from };
          };
          let toMatch = switch (f.toDate) {
            case null { true };
            case (?to) { tx.date <= to };
          };
          walletMatch and categoryMatch and fromMatch and toMatch;
        }).map<Types.TransactionInternal, Types.Transaction>(func(tx) {
          toView(tx);
        }).toArray();
      };
    };
  };

  public func getCurrentMonth(
    transactions : List.List<Types.TransactionInternal>,
  ) : [Types.Transaction] {
    let currentMonth = timestampToMonthKey(Time.now());
    transactions.filter(func(tx) {
      timestampToMonthKey(tx.date) == currentMonth;
    }).map<Types.TransactionInternal, Types.Transaction>(func(tx) {
      toView(tx);
    }).toArray();
  };

  public func update(
    transactions : List.List<Types.TransactionInternal>,
    args : Types.UpdateTransactionArgs,
  ) : Bool {
    var found = false;
    transactions.mapInPlace(func(tx) {
      if (tx.id == args.id) {
        tx.walletId := args.walletId;
        tx.categoryId := args.categoryId;
        tx.amount := args.amount;
        tx.transactionType := args.transactionType;
        tx.date := args.date;
        tx.note := args.note;
        found := true;
        tx;
      } else { tx };
    });
    found;
  };

  public func delete(
    transactions : List.List<Types.TransactionInternal>,
    id : Types.TransactionId,
  ) : Bool {
    let sizeBefore = transactions.size();
    let filtered = transactions.filter(func(tx) { tx.id != id });
    transactions.clear();
    transactions.append(filtered);
    transactions.size() < sizeBefore;
  };

  public func sumForMonth(
    transactions : List.List<Types.TransactionInternal>,
    categoryId : ?Nat,
    month : Common.MonthKey,
    txType : Text,
  ) : Int {
    transactions.foldLeft<Int, Types.TransactionInternal>(0, func(acc, tx) {
      let monthMatch = timestampToMonthKey(tx.date) == month;
      let typeMatch = tx.transactionType == txType;
      let catMatch = switch (categoryId) {
        case null { true };
        case (?cid) { tx.categoryId == cid };
      };
      if (monthMatch and typeMatch and catMatch) {
        acc + tx.amount;
      } else {
        acc;
      };
    });
  };
};
