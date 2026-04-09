import Types "../types/preferences";

module {
  public func defaultPreferences() : Types.Preferences {
    {
      var currencySymbol = "$";
      var accentColor = "#6C63FF";
      var darkMode = true;
      var onboardingComplete = false;
    };
  };

  public func get(prefs : Types.Preferences) : Types.PreferencesView {
    {
      currencySymbol = prefs.currencySymbol;
      accentColor = prefs.accentColor;
      darkMode = prefs.darkMode;
      onboardingComplete = prefs.onboardingComplete;
    };
  };

  public func update(prefs : Types.Preferences, args : Types.UpdatePreferencesArgs) {
    prefs.currencySymbol := args.currencySymbol;
    prefs.accentColor := args.accentColor;
    prefs.darkMode := args.darkMode;
    prefs.onboardingComplete := args.onboardingComplete;
  };
};
