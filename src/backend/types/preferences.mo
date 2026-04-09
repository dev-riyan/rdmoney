module {
  public type Preferences = {
    var currencySymbol : Text;
    var accentColor : Text;
    var darkMode : Bool;
    var onboardingComplete : Bool;
  };

  public type PreferencesView = {
    currencySymbol : Text;
    accentColor : Text;
    darkMode : Bool;
    onboardingComplete : Bool;
  };

  public type UpdatePreferencesArgs = {
    currencySymbol : Text;
    accentColor : Text;
    darkMode : Bool;
    onboardingComplete : Bool;
  };
};
