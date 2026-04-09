import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Download, Minus, TrendingDown, TrendingUp } from "lucide-react";
import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  useCategories,
  usePreferences,
  useTransactions,
  useWallets,
} from "../lib/backend";
import {
  dateToTimestamp,
  formatCurrency,
  formatShortDate,
  getDateRange,
  timestampToDate,
} from "../lib/utils";
import type { Category, Period, Transaction, Wallet } from "../types";

// ── Chart colors mapped from OKLCH CSS vars ──────────────────────────────────
const CHART_COLORS = [
  "oklch(var(--chart-1))",
  "oklch(var(--chart-2))",
  "oklch(var(--chart-3))",
  "oklch(var(--chart-4))",
  "oklch(var(--chart-5))",
];

const INCOME_COLOR = "oklch(0.7 0.22 142)"; // emerald
const EXPENSE_COLOR = "oklch(0.62 0.19 25)"; // red/destructive

// ── Period button config ──────────────────────────────────────────────────────
const PERIODS: { label: string; value: Period }[] = [
  { label: "Day", value: "day" },
  { label: "Week", value: "week" },
  { label: "Month", value: "month" },
  { label: "Year", value: "year" },
  { label: "Custom", value: "custom" },
];

// ── Helpers ───────────────────────────────────────────────────────────────────
function toDisplayAmount(amount: bigint): number {
  return Number(amount) / 100;
}

function formatBarLabel(date: Date, period: Period, groupKey: string): string {
  if (period === "year") {
    return date.toLocaleDateString("en-US", { month: "short" });
  }
  if (period === "month") {
    const weekPart = groupKey.split("-W")[1] ?? groupKey;
    return `W${weekPart}`;
  }
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function getGroupKey(date: Date, period: Period): string {
  const y = date.getFullYear();
  const m = date.getMonth();
  const d = date.getDate();

  if (period === "year") return `${y}-${String(m + 1).padStart(2, "0")}`;
  if (period === "month") {
    const weekNum = Math.ceil(d / 7);
    return `${y}-${String(m + 1).padStart(2, "0")}-W${weekNum}`;
  }
  // day / week / custom → daily
  return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

type TrendItem = {
  label: string;
  income: number;
  expense: number;
};

function buildTrend(transactions: Transaction[], period: Period): TrendItem[] {
  const map = new Map<
    string,
    { label: string; income: number; expense: number; dateRef: Date }
  >();

  for (const tx of transactions) {
    const date = timestampToDate(tx.date);
    const key = getGroupKey(date, period);
    if (!map.has(key)) {
      map.set(key, { label: "", income: 0, expense: 0, dateRef: date });
    }
    const entry = map.get(key)!;
    if (tx.transactionType === "income") {
      entry.income += toDisplayAmount(tx.amount);
    } else {
      entry.expense += toDisplayAmount(tx.amount);
    }
  }

  // Sort by key and build labels
  return Array.from(map.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, { income, expense, dateRef }]) => ({
      label: formatBarLabel(dateRef, period, key),
      income: Number.parseFloat(income.toFixed(2)),
      expense: Number.parseFloat(expense.toFixed(2)),
    }));
}

type CategorySlice = {
  name: string;
  value: number;
  color: string;
  percent: number;
};

function buildCategorySlices(
  transactions: Transaction[],
  categories: Category[],
): CategorySlice[] {
  const catMap = new Map<bigint, Category>(categories.map((c) => [c.id, c]));
  const totals = new Map<bigint, number>();

  for (const tx of transactions) {
    if (tx.transactionType !== "expense") continue;
    totals.set(
      tx.categoryId,
      (totals.get(tx.categoryId) ?? 0) + toDisplayAmount(tx.amount),
    );
  }

  const totalExpense = Array.from(totals.values()).reduce((a, b) => a + b, 0);

  return Array.from(totals.entries())
    .map(([catId, value], i) => {
      const cat = catMap.get(catId);
      return {
        name: cat?.name ?? "Unknown",
        value: Number.parseFloat(value.toFixed(2)),
        color: cat?.color || CHART_COLORS[i % CHART_COLORS.length],
        percent: totalExpense > 0 ? (value / totalExpense) * 100 : 0,
      };
    })
    .sort((a, b) => b.value - a.value);
}

// ── Custom Tooltip ─────────────────────────────────────────────────────────────
interface TooltipPayloadItem {
  name: string;
  value: number;
  color: string;
}
interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
  currencySymbol: string;
}
function CustomTooltip({
  active,
  payload,
  label,
  currencySymbol,
}: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-popover border border-border rounded-lg px-3 py-2 shadow-elevated text-sm">
      {label && <p className="text-muted-foreground mb-1 text-xs">{label}</p>}
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2">
          <span
            className="inline-block w-2.5 h-2.5 rounded-full flex-shrink-0"
            style={{ background: p.color }}
          />
          <span className="text-foreground font-medium tabular-nums">
            {formatCurrency(BigInt(Math.round(p.value * 100)), currencySymbol)}
          </span>
          <span className="text-muted-foreground capitalize">{p.name}</span>
        </div>
      ))}
    </div>
  );
}

// ── Pie Tooltip ────────────────────────────────────────────────────────────────
interface PieTooltipProps {
  active?: boolean;
  payload?: {
    name: string;
    value: number;
    payload: { percent: number; color: string };
  }[];
  currencySymbol: string;
}
function PieTooltip({ active, payload, currencySymbol }: PieTooltipProps) {
  if (!active || !payload?.length) return null;
  const p = payload[0];
  return (
    <div className="bg-popover border border-border rounded-lg px-3 py-2 shadow-elevated text-sm">
      <div className="flex items-center gap-2">
        <span
          className="inline-block w-2.5 h-2.5 rounded-full flex-shrink-0"
          style={{ background: p.payload.color }}
        />
        <span className="font-semibold text-foreground">{p.name}</span>
      </div>
      <p className="text-foreground tabular-nums mt-0.5">
        {formatCurrency(BigInt(Math.round(p.value * 100)), currencySymbol)}{" "}
        <span className="text-muted-foreground text-xs">
          ({p.payload.percent.toFixed(1)}%)
        </span>
      </p>
    </div>
  );
}

// ── Stat Card ──────────────────────────────────────────────────────────────────
interface StatCardProps {
  label: string;
  amount: bigint;
  variant: "income" | "expense" | "net";
  currencySymbol: string;
}
function StatCard({ label, amount, variant, currencySymbol }: StatCardProps) {
  const isNeg = amount < 0n;
  const absAmt = isNeg ? -amount : amount;
  const colorClass =
    variant === "income"
      ? "text-[oklch(0.7_0.22_142)]"
      : variant === "expense"
        ? "text-destructive"
        : isNeg
          ? "text-destructive"
          : "text-[oklch(0.7_0.22_142)]";
  const Icon =
    variant === "income"
      ? TrendingUp
      : variant === "expense"
        ? TrendingDown
        : Minus;

  return (
    <Card className="bg-card border-border p-4 flex flex-col gap-1">
      <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-medium uppercase tracking-wide">
        <Icon className="w-3.5 h-3.5" />
        {label}
      </div>
      <p
        className={`text-xl font-display font-semibold tabular-nums ${colorClass}`}
      >
        {isNeg && variant === "net" ? "-" : ""}
        {formatCurrency(absAmt, currencySymbol)}
      </p>
    </Card>
  );
}

// ── CSV Export ─────────────────────────────────────────────────────────────────
function exportToCSV(
  transactions: Transaction[],
  categories: Category[],
  wallets: Wallet[],
  period: Period,
) {
  const catMap = new Map<bigint, string>(categories.map((c) => [c.id, c.name]));
  const walletMap = new Map<bigint, string>(wallets.map((w) => [w.id, w.name]));

  const rows = [
    ["Date", "Type", "Amount", "Category", "Wallet", "Note"],
    ...transactions.map((tx) => [
      new Date(Number(tx.date / 1_000_000n)).toISOString().slice(0, 10),
      tx.transactionType,
      (Number(tx.amount) / 100).toFixed(2),
      catMap.get(tx.categoryId) ?? "",
      walletMap.get(tx.walletId) ?? "",
      tx.note ?? "",
    ]),
  ];

  const csv = rows
    .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `transactions-${period}-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

// ── Main Component ─────────────────────────────────────────────────────────────
export default function AnalyticsPage() {
  const [period, setPeriod] = useState<Period>("month");
  const [customFrom, setCustomFrom] = useState<string>("");
  const [customTo, setCustomTo] = useState<string>("");
  const [selectedWalletId, setSelectedWalletId] = useState<string>("all");

  const { data: allTransactions = [], isLoading: txLoading } =
    useTransactions(null);
  const { data: wallets = [], isLoading: walletsLoading } = useWallets();
  const { data: categories = [], isLoading: catsLoading } = useCategories();
  const { data: prefs } = usePreferences();

  const currencySymbol = prefs?.currencySymbol ?? "$";
  const isLoading = txLoading || walletsLoading || catsLoading;

  // Build effective date range
  const dateRange = useMemo(() => {
    if (period === "custom" && customFrom && customTo) {
      return {
        from: dateToTimestamp(new Date(customFrom)),
        to: dateToTimestamp(new Date(`${customTo}T23:59:59`)),
      };
    }
    return getDateRange(period);
  }, [period, customFrom, customTo]);

  // Filter transactions by period + wallet
  const filteredTransactions = useMemo(() => {
    return allTransactions.filter((tx) => {
      const inRange = tx.date >= dateRange.from && tx.date <= dateRange.to;
      const inWallet =
        selectedWalletId === "all" || tx.walletId === BigInt(selectedWalletId);
      return inRange && inWallet;
    });
  }, [allTransactions, dateRange, selectedWalletId]);

  // Summary stats
  const { totalIncome, totalExpense, netAmount } = useMemo(() => {
    let inc = 0n;
    let exp = 0n;
    for (const tx of filteredTransactions) {
      if (tx.transactionType === "income") inc += tx.amount;
      else exp += tx.amount;
    }
    return { totalIncome: inc, totalExpense: exp, netAmount: inc - exp };
  }, [filteredTransactions]);

  // Chart data
  const trendData = useMemo(
    () => buildTrend(filteredTransactions, period),
    [filteredTransactions, period],
  );

  const categorySlices = useMemo(
    () => buildCategorySlices(filteredTransactions, categories),
    [filteredTransactions, categories],
  );

  return (
    <div
      className="p-4 md:p-6 space-y-6 max-w-5xl mx-auto"
      data-ocid="analytics-page"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h1 className="text-xl font-display font-semibold text-foreground">
            Analytics
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Insights into your spending patterns
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="gap-1.5"
          data-ocid="export-csv-btn"
          onClick={() =>
            exportToCSV(filteredTransactions, categories, wallets, period)
          }
          disabled={filteredTransactions.length === 0}
        >
          <Download className="w-4 h-4" />
          Export CSV
        </Button>
      </div>

      {/* Controls row */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Period tabs */}
        <div
          className="flex bg-muted rounded-lg p-0.5 gap-0.5"
          role="tablist"
          aria-label="Period filter"
          data-ocid="period-filter"
        >
          {PERIODS.map(({ label, value }) => (
            <button
              type="button"
              key={value}
              role="tab"
              aria-selected={period === value}
              onClick={() => setPeriod(value)}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors duration-150 ${
                period === value
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              data-ocid={`period-${value}`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Wallet filter */}
        <Select value={selectedWalletId} onValueChange={setSelectedWalletId}>
          <SelectTrigger
            className="w-40 h-9 text-sm bg-card border-border"
            data-ocid="wallet-filter"
          >
            <SelectValue placeholder="All Wallets" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Wallets</SelectItem>
            {wallets.map((w) => (
              <SelectItem key={String(w.id)} value={String(w.id)}>
                {w.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Custom date range pickers */}
      {period === "custom" && (
        <div className="flex flex-wrap items-center gap-3 bg-card border border-border rounded-lg p-3">
          <label
            htmlFor="custom-from-date"
            className="text-sm text-muted-foreground font-medium"
          >
            From
          </label>
          <input
            id="custom-from-date"
            type="date"
            value={customFrom}
            onChange={(e) => setCustomFrom(e.target.value)}
            className="bg-input border border-border rounded-md px-3 py-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            data-ocid="custom-from-date"
          />
          <label
            htmlFor="custom-to-date"
            className="text-sm text-muted-foreground font-medium"
          >
            To
          </label>
          <input
            id="custom-to-date"
            type="date"
            value={customTo}
            onChange={(e) => setCustomTo(e.target.value)}
            className="bg-input border border-border rounded-md px-3 py-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            data-ocid="custom-to-date"
          />
        </div>
      )}

      {/* Summary stats */}
      {isLoading ? (
        <div className="grid grid-cols-3 gap-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-20 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-3" data-ocid="summary-stats">
          <StatCard
            label="Income"
            amount={totalIncome}
            variant="income"
            currencySymbol={currencySymbol}
          />
          <StatCard
            label="Expense"
            amount={totalExpense}
            variant="expense"
            currencySymbol={currencySymbol}
          />
          <StatCard
            label="Net"
            amount={netAmount}
            variant="net"
            currencySymbol={currencySymbol}
          />
        </div>
      )}

      {/* Charts row */}
      {isLoading ? (
        <div className="grid md:grid-cols-2 gap-4">
          <Skeleton className="h-72 rounded-xl" />
          <Skeleton className="h-72 rounded-xl" />
        </div>
      ) : filteredTransactions.length === 0 ? (
        <Card
          className="bg-card border-border p-12 flex flex-col items-center gap-3 text-center"
          data-ocid="empty-state"
        >
          <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-muted-foreground" />
          </div>
          <p className="text-foreground font-medium">
            No transactions in this period
          </p>
          <p className="text-sm text-muted-foreground">
            Add transactions to see analytics
          </p>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {/* Pie Chart */}
          <Card
            className="bg-card border-border p-4"
            data-ocid="pie-chart-card"
          >
            <h2 className="text-sm font-semibold text-foreground mb-4">
              Spending by Category
            </h2>
            {categorySlices.length === 0 ? (
              <div className="flex items-center justify-center h-56 text-sm text-muted-foreground">
                No expense data
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie
                    data={categorySlices}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    innerRadius={50}
                    paddingAngle={2}
                  >
                    {categorySlices.map((slice) => (
                      <Cell key={slice.name} fill={slice.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    content={(props) => (
                      <PieTooltip
                        active={props.active}
                        payload={props.payload as PieTooltipProps["payload"]}
                        currencySymbol={currencySymbol}
                      />
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </Card>

          {/* Bar Chart */}
          <Card
            className="bg-card border-border p-4"
            data-ocid="bar-chart-card"
          >
            <h2 className="text-sm font-semibold text-foreground mb-4">
              Spending Trend
              <span className="text-muted-foreground font-normal text-xs ml-2">
                (
                {period === "year"
                  ? "Monthly"
                  : period === "month"
                    ? "Weekly"
                    : "Daily"}
                )
              </span>
            </h2>
            {trendData.length === 0 ? (
              <div className="flex items-center justify-center h-56 text-sm text-muted-foreground">
                No data
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={trendData} barGap={2} barCategoryGap="25%">
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="oklch(var(--border))"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="label"
                    tick={{
                      fill: "oklch(var(--muted-foreground))",
                      fontSize: 11,
                    }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{
                      fill: "oklch(var(--muted-foreground))",
                      fontSize: 11,
                    }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) =>
                      v >= 1000
                        ? `${currencySymbol}${(v / 1000).toFixed(1)}k`
                        : `${currencySymbol}${v}`
                    }
                    width={56}
                  />
                  <Tooltip
                    content={(props) => (
                      <CustomTooltip
                        active={props.active}
                        payload={props.payload as TooltipPayloadItem[]}
                        label={props.label as string}
                        currencySymbol={currencySymbol}
                      />
                    )}
                  />
                  <Legend
                    wrapperStyle={{
                      fontSize: 12,
                      color: "oklch(var(--muted-foreground))",
                    }}
                  />
                  <Bar
                    dataKey="expense"
                    name="Expense"
                    fill={EXPENSE_COLOR}
                    radius={[3, 3, 0, 0]}
                  />
                  <Bar
                    dataKey="income"
                    name="Income"
                    fill={INCOME_COLOR}
                    radius={[3, 3, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </Card>
        </div>
      )}

      {/* Category Breakdown List */}
      {!isLoading && categorySlices.length > 0 && (
        <Card
          className="bg-card border-border p-4"
          data-ocid="category-breakdown"
        >
          <h2 className="text-sm font-semibold text-foreground mb-4">
            Category Breakdown
          </h2>
          <div className="space-y-3">
            {categorySlices.map((slice, i) => (
              <div
                key={slice.name}
                className="flex items-center gap-3"
                data-ocid={`category-row-${i}`}
              >
                {/* Rank */}
                <span className="text-xs text-muted-foreground tabular-nums w-4 shrink-0">
                  {i + 1}
                </span>
                {/* Color dot */}
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ background: slice.color }}
                />
                {/* Name */}
                <span className="text-sm text-foreground flex-1 min-w-0 truncate">
                  {slice.name}
                </span>
                {/* Progress bar */}
                <div className="flex-1 min-w-0 max-w-[120px] h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${slice.percent.toFixed(1)}%`,
                      background: slice.color,
                    }}
                  />
                </div>
                {/* Percentage */}
                <span className="text-xs text-muted-foreground tabular-nums w-10 text-right shrink-0">
                  {slice.percent.toFixed(1)}%
                </span>
                {/* Amount */}
                <span className="text-sm font-medium text-foreground tabular-nums w-24 text-right shrink-0">
                  {formatCurrency(
                    BigInt(Math.round(slice.value * 100)),
                    currencySymbol,
                  )}
                </span>
              </div>
            ))}
          </div>
          {/* Total row */}
          <div className="mt-4 pt-3 border-t border-border flex items-center justify-between">
            <span className="text-sm text-muted-foreground font-medium">
              Total Expenses
            </span>
            <span className="text-sm font-semibold text-destructive tabular-nums">
              {formatCurrency(totalExpense, currencySymbol)}
            </span>
          </div>
        </Card>
      )}
    </div>
  );
}
