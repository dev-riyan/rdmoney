import Map "mo:core/Map";
import Principal "mo:core/Principal";
import PrefTypes "../types/preferences";
import PrefLib "../lib/preferences";

mixin (prefsMap : Map.Map<Principal, PrefTypes.Preferences>) {
  func getOrCreatePrefs(caller : Principal) : PrefTypes.Preferences {
    switch (prefsMap.get(caller)) {
      case (?p) { p };
      case null {
        let p = PrefLib.defaultPreferences();
        prefsMap.add(caller, p);
        p;
      };
    };
  };

  public shared query ({ caller }) func getPreferences() : async PrefTypes.PreferencesView {
    switch (prefsMap.get(caller)) {
      case (?p) { PrefLib.get(p) };
      case null { PrefLib.get(PrefLib.defaultPreferences()) };
    };
  };

  public shared ({ caller }) func updatePreferences(args : PrefTypes.UpdatePreferencesArgs) : async () {
    let p = getOrCreatePrefs(caller);
    PrefLib.update(p, args);
  };
};
