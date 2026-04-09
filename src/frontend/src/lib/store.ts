import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { DateRange, Period } from "../types";

interface UIStore {
  // Selection state
  selectedWalletId: bigint | null;
  selectedPeriod: Period;
  customDateRange: DateRange | null;

  // Display preferences (synced from backend prefs, also local fallback)
  currencySymbol: string;
  accentColor: string;
  darkMode: boolean;

  // Actions
  setSelectedWalletId: (id: bigint | null) => void;
  setSelectedPeriod: (period: Period) => void;
  setCustomDateRange: (range: DateRange | null) => void;
  setCurrencySymbol: (symbol: string) => void;
  setAccentColor: (color: string) => void;
  setDarkMode: (enabled: boolean) => void;
}

export const useStore = create<UIStore>()(
  persist(
    (set) => ({
      selectedWalletId: null,
      selectedPeriod: "month",
      customDateRange: null,
      currencySymbol: "$",
      accentColor: "142",
      darkMode: true,

      setSelectedWalletId: (id) => set({ selectedWalletId: id }),
      setSelectedPeriod: (period) => set({ selectedPeriod: period }),
      setCustomDateRange: (range) => set({ customDateRange: range }),
      setCurrencySymbol: (symbol) => set({ currencySymbol: symbol }),
      setAccentColor: (color) => set({ accentColor: color }),
      setDarkMode: (enabled) => set({ darkMode: enabled }),
    }),
    {
      name: "rdmoney-ui-state",
      partialize: (state) => ({
        currencySymbol: state.currencySymbol,
        accentColor: state.accentColor,
        darkMode: state.darkMode,
        selectedPeriod: state.selectedPeriod,
      }),
    },
  ),
);
