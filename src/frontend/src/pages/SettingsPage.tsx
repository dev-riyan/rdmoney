import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useTheme } from "../hooks/useTheme";
import { usePreferences } from "../lib/backend";
import { useUpdatePreferences } from "../lib/mutations";
import { useStore } from "../lib/store";

const CURRENCIES = [
  { symbol: "$", label: "$ — US Dollar" },
  { symbol: "€", label: "€ — Euro" },
  { symbol: "£", label: "£ — British Pound" },
  { symbol: "¥", label: "¥ — Japanese Yen" },
  { symbol: "₹", label: "₹ — Indian Rupee" },
  { symbol: "₩", label: "₩ — South Korean Won" },
  { symbol: "₦", label: "₦ — Nigerian Naira" },
  { symbol: "₱", label: "₱ — Philippine Peso" },
  { symbol: "฿", label: "฿ — Thai Baht" },
  { symbol: "R$", label: "R$ — Brazilian Real" },
  { symbol: "A$", label: "A$ — Australian Dollar" },
  { symbol: "C$", label: "C$ — Canadian Dollar" },
];

const ACCENT_COLORS: { hue: string; label: string; bg: string }[] = [
  { hue: "142", label: "Emerald", bg: "oklch(0.6 0.2 142)" },
  { hue: "262", label: "Violet", bg: "oklch(0.6 0.22 262)" },
  { hue: "200", label: "Sky", bg: "oklch(0.62 0.18 200)" },
  { hue: "25", label: "Amber", bg: "oklch(0.68 0.2 60)" },
  { hue: "340", label: "Rose", bg: "oklch(0.62 0.22 340)" },
];

function SettingRow({
  label,
  description,
  children,
}: {
  label: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">{label}</p>
        {description && (
          <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
        )}
      </div>
      <div className="flex-shrink-0">{children}</div>
    </div>
  );
}

export default function SettingsPage() {
  const { data: prefs, isLoading } = usePreferences();
  const updatePrefs = useUpdatePreferences();
  const { darkMode, accentColor, currencySymbol } = useStore();
  useTheme();

  async function save(
    patch: Partial<{
      darkMode: boolean;
      accentColor: string;
      currencySymbol: string;
      onboardingComplete: boolean;
    }>,
  ) {
    if (!prefs) return;
    try {
      await updatePrefs.mutateAsync({
        darkMode: patch.darkMode ?? prefs.darkMode,
        accentColor: patch.accentColor ?? prefs.accentColor,
        currencySymbol: patch.currencySymbol ?? prefs.currencySymbol,
        onboardingComplete:
          patch.onboardingComplete ?? prefs.onboardingComplete,
      });
    } catch {
      toast.error("Failed to save settings");
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 pt-6 pb-4">
        <h1 className="text-xl font-display font-semibold text-foreground tracking-tight">
          Settings
        </h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Customize your experience
        </p>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-8 space-y-6">
        {/* Appearance */}
        <section
          className="rounded-2xl border border-border bg-card px-4"
          data-ocid="settings-appearance"
        >
          <h2 className="pt-4 pb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Appearance
          </h2>

          {isLoading ? (
            <div className="space-y-3 py-3">
              <Skeleton className="h-10 w-full rounded-lg" />
              <Skeleton className="h-10 w-full rounded-lg" />
            </div>
          ) : (
            <>
              {/* Dark mode */}
              <SettingRow
                label="Dark Mode"
                description="Switch between light and dark theme"
              >
                <Switch
                  data-ocid="settings-dark-mode-toggle"
                  checked={darkMode}
                  onCheckedChange={(checked) => save({ darkMode: checked })}
                />
              </SettingRow>

              <Separator />

              {/* Accent color */}
              <SettingRow
                label="Accent Color"
                description="Choose your primary theme color"
              >
                <div
                  className="flex items-center gap-2"
                  data-ocid="settings-accent-picker"
                >
                  {ACCENT_COLORS.map((c) => (
                    <button
                      key={c.hue}
                      type="button"
                      aria-label={`${c.label} accent`}
                      onClick={() => save({ accentColor: c.hue })}
                      className={cn(
                        "w-7 h-7 rounded-full transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        accentColor === c.hue
                          ? "ring-2 ring-offset-2 ring-offset-card scale-110"
                          : "opacity-70 hover:opacity-100",
                      )}
                      style={{
                        backgroundColor: c.bg,
                        ["--tw-ring-color" as string]: c.bg,
                      }}
                    />
                  ))}
                </div>
              </SettingRow>
            </>
          )}
        </section>

        {/* Regional */}
        <section
          className="rounded-2xl border border-border bg-card px-4"
          data-ocid="settings-regional"
        >
          <h2 className="pt-4 pb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Regional
          </h2>

          {isLoading ? (
            <div className="py-3">
              <Skeleton className="h-10 w-full rounded-lg" />
            </div>
          ) : (
            <SettingRow
              label="Currency Symbol"
              description="Used throughout the app for display"
            >
              <Select
                value={currencySymbol}
                onValueChange={(val) => save({ currencySymbol: val })}
              >
                <SelectTrigger
                  className="w-44"
                  data-ocid="settings-currency-select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CURRENCIES.map((c) => (
                    <SelectItem key={c.symbol} value={c.symbol}>
                      {c.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </SettingRow>
          )}
        </section>

        {/* About */}
        <section
          className="rounded-2xl border border-border bg-card px-4"
          data-ocid="settings-about"
        >
          <h2 className="pt-4 pb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            About
          </h2>
          <div className="py-4 space-y-2">
            <p className="text-sm text-foreground font-medium">RDMoney Pro</p>
            <p className="text-xs text-muted-foreground">
              Privacy-first expense tracker. All data stored locally on your
              device. No bank linking, no cloud sync.
            </p>
            <p className="text-xs text-muted-foreground">Version 1.0.0</p>
          </div>
        </section>
      </div>
    </div>
  );
}
