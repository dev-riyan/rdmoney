import Common "common";

module {
  public type WalletId = Nat;

  public type WalletInternal = {
    id : WalletId;
    var name : Text;
    var walletType : Text;
    var initialBalance : Int;
    var color : ?Text;
    createdAt : Common.Timestamp;
  };

  public type Wallet = {
    id : WalletId;
    name : Text;
    walletType : Text;
    initialBalance : Int;
    currentBalance : Int;
    color : ?Text;
    createdAt : Common.Timestamp;
  };

  public type CreateWalletArgs = {
    name : Text;
    walletType : Text;
    balance : Int;
    color : ?Text;
  };

  public type UpdateWalletArgs = {
    id : WalletId;
    name : Text;
    walletType : Text;
    color : ?Text;
  };
};
