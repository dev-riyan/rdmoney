import { BudgetBar } from "@/components/BudgetBar";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useBudgets, useCategories, usePreferences } from "@/lib/backend";
import {
  useDeleteBudget,
  useSetCategoryBudget,
  useSetGlobalBudget,
} from "@/lib/mutations";
import { formatCurrency, getBudgetPercent, getCurrentMonth } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { Budget, BudgetId, Category, CategoryId } from "@/types/index";
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Globe,
  Pencil,
  PiggyBank,
  Plus,
  Trash2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

// ── Month helpers ─────────────────────────────────────────────────────────────

function parseMonth(key: string): { year: number; month: number } {
  const [y, m] = key.split("-").map(Number);
  return { year: y, month: m };
}

function monthKeyToLabel(key: string): string {
  const { year, month } = parseMonth(key);
  return new Date(year, month - 1, 1).toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });
}

function shiftMonth(key: string, delta: number): string {
  const { year, month } = parseMonth(key);
  const d = new Date(year, month - 1 + delta, 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function MonthSelector({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const isCurrent = value === getCurrentMonth();
  return (
    <div className="flex items-center gap-2">
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8"
        onClick={() => onChange(shiftMonth(value, -1))}
        aria-label="Previous month"
        data-ocid="month-prev"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <span className="font-display font-semibold text-foreground min-w-[140px] text-center text-sm">
        {monthKeyToLabel(value)}
      </span>
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8"
        onClick={() => onChange(shiftMonth(value, 1))}
        aria-label="Next month"
        data-ocid="month-next"
        disabled={isCurrent}
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}

interface BudgetCardProps {
  budget: Budget;
  category?: Category;
  currencySymbol: string;
  onEdit: (b: Budget) => void;
  onDelete: (id: BudgetId) => void;
}

function BudgetCard({
  budget,
  category,
  currencySymbol,
  onEdit,
  onDelete,
}: BudgetCardProps) {
  const percent = getBudgetPercent(budget.spent, budget.monthlyLimit);
  const isOver = percent >= 100;
  const isGlobal = !budget.categoryId;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className={cn(
        "rounded-xl border bg-card p-4 space-y-3 transition-smooth",
        isOver && "border-rose-500/40",
      )}
      data-ocid="budget-card"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {isGlobal ? (
            <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-primary/15">
              <Globe className="h-4 w-4 text-primary" />
            </span>
          ) : category ? (
            <span
              className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full text-base"
              style={{ background: `${category.color}22` }}
            >
              {category.icon ?? "📦"}
            </span>
          ) : null}
          <div className="min-w-0">
            <p className="font-medium text-sm text-foreground truncate">
              {isGlobal ? "Global Budget" : (category?.name ?? "Unknown")}
            </p>
            {isGlobal && (
              <p className="text-xs text-muted-foreground">
                All categories combined
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1 flex-shrink-0">
          {isOver && (
            <Badge
              variant="destructive"
              className="text-xs px-2 gap-1"
              data-ocid="over-budget-badge"
            >
              <AlertTriangle className="h-3 w-3" />
              Over budget
            </Badge>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => onEdit(budget)}
            aria-label="Edit budget"
            data-ocid="budget-edit-btn"
          >
            <Pencil className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-destructive hover:text-destructive"
            onClick={() => onDelete(budget.id)}
            aria-label="Delete budget"
            data-ocid="budget-delete-btn"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      <BudgetBar
        label={isGlobal ? "Overall spending" : (category?.name ?? "Unknown")}
        spent={budget.spent}
        limit={budget.monthlyLimit}
        currencySymbol={currencySymbol}
        showIcon={isGlobal ? undefined : (category?.icon ?? "📦")}
      />
    </motion.div>
  );
}

interface UnbudgetedRowProps {
  category: Category;
  spent: bigint;
  currencySymbol: string;
  onAdd: (cat: Category) => void;
}

function UnbudgetedRow({
  category,
  spent,
  currencySymbol,
  onAdd,
}: UnbudgetedRowProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="flex items-center gap-3 rounded-lg bg-muted/30 border border-border/50 px-3 py-2.5"
      data-ocid="unbudgeted-row"
    >
      <span
        className="flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-full text-sm"
        style={{ background: `${category.color}22` }}
      >
        {category.icon ?? "📦"}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">
          {category.name}
        </p>
        <p className="text-xs text-muted-foreground font-mono tabular-nums">
          {formatCurrency(spent, currencySymbol)} spent
        </p>
      </div>
      <Button
        variant="ghost"
        size="sm"
        className="text-xs text-muted-foreground hover:text-foreground flex-shrink-0"
        onClick={() => onAdd(category)}
        data-ocid="unbudgeted-add-btn"
      >
        <Plus className="h-3 w-3 mr-1" />
        Set budget
      </Button>
    </motion.div>
  );
}

// ── Budget Form Dialog ────────────────────────────────────────────────────────

type BudgetMode = "category" | "global";

interface BudgetDialogProps {
  open: boolean;
  onClose: () => void;
  mode: "add" | "edit";
  initialCategory?: CategoryId | null;
  initialLimit?: bigint;
  budgetId?: BudgetId;
  categories: Category[];
  budgetedCategoryIds: Set<string>;
  month: string;
  currencySymbol: string;
  onSave: (
    type: BudgetMode,
    categoryId: CategoryId | null,
    limit: bigint,
  ) => void;
  isSaving?: boolean;
}

function BudgetDialog({
  open,
  onClose,
  mode,
  initialCategory,
  initialLimit,
  categories,
  budgetedCategoryIds,
  month,
  currencySymbol,
  onSave,
  isSaving,
}: BudgetDialogProps) {
  const [budgetMode, setBudgetMode] = useState<BudgetMode>(
    initialCategory != null ? "category" : "global",
  );
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(
    initialCategory != null ? String(initialCategory) : "",
  );
  const [limitStr, setLimitStr] = useState<string>(
    initialLimit != null ? String(Number(initialLimit) / 100) : "",
  );

  // Reset on open
  const handleOpenChange = (v: boolean) => {
    if (!v) onClose();
  };

  const availableCategories =
    mode === "add"
      ? categories.filter((c) => !budgetedCategoryIds.has(String(c.id)))
      : categories;

  const handleSave = () => {
    const limitNum = Number.parseFloat(limitStr);
    if (!Number.isFinite(limitNum) || limitNum <= 0) {
      toast.error("Please enter a valid limit amount.");
      return;
    }
    if (budgetMode === "category" && !selectedCategoryId) {
      toast.error("Please select a category.");
      return;
    }
    const limitBigInt = BigInt(Math.round(limitNum * 100));
    const catId = budgetMode === "category" ? BigInt(selectedCategoryId) : null;
    onSave(budgetMode, catId, limitBigInt);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-sm" data-ocid="budget-dialog">
        <DialogHeader>
          <DialogTitle>
            {mode === "add" ? "Add Budget" : "Edit Budget"}
          </DialogTitle>
          <DialogDescription>
            Set a monthly spending limit for {monthKeyToLabel(month)}.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-1">
          {mode === "add" && (
            <div className="space-y-1.5">
              <Label>Budget type</Label>
              <div className="flex gap-2">
                <Button
                  variant={budgetMode === "category" ? "default" : "outline"}
                  size="sm"
                  className="flex-1"
                  onClick={() => setBudgetMode("category")}
                  data-ocid="budget-type-category"
                >
                  Category
                </Button>
                <Button
                  variant={budgetMode === "global" ? "default" : "outline"}
                  size="sm"
                  className="flex-1"
                  onClick={() => setBudgetMode("global")}
                  data-ocid="budget-type-global"
                >
                  <Globe className="h-3.5 w-3.5 mr-1.5" />
                  Global
                </Button>
              </div>
            </div>
          )}

          {budgetMode === "category" && (
            <div className="space-y-1.5">
              <Label htmlFor="budget-category">Category</Label>
              <Select
                value={selectedCategoryId}
                onValueChange={setSelectedCategoryId}
                disabled={mode === "edit"}
              >
                <SelectTrigger
                  id="budget-category"
                  data-ocid="budget-category-select"
                >
                  <SelectValue placeholder="Select category..." />
                </SelectTrigger>
                <SelectContent>
                  {availableCategories.map((c) => (
                    <SelectItem key={String(c.id)} value={String(c.id)}>
                      <span className="flex items-center gap-2">
                        <span>{c.icon ?? "📦"}</span>
                        <span>{c.name}</span>
                      </span>
                    </SelectItem>
                  ))}
                  {availableCategories.length === 0 && (
                    <SelectItem value="_none" disabled>
                      All categories budgeted
                    </SelectItem>
                  )}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="budget-limit">
              Monthly limit ({currencySymbol})
            </Label>
            <Input
              id="budget-limit"
              type="number"
              min="0.01"
              step="0.01"
              placeholder="e.g. 500.00"
              value={limitStr}
              onChange={(e) => setLimitStr(e.target.value)}
              data-ocid="budget-limit-input"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} data-ocid="budget-cancel">
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={isSaving}
            data-ocid="budget-save"
          >
            {isSaving
              ? "Saving…"
              : mode === "add"
                ? "Add budget"
                : "Save changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function BudgetPage() {
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth());
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Budget | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<BudgetId | null>(null);
  const [prefillCategory, setPrefillCategory] = useState<Category | null>(null);

  const { data: budgets = [], isLoading: budgetsLoading } =
    useBudgets(selectedMonth);
  const { data: categories = [], isLoading: catsLoading } = useCategories();
  const { data: preferences } = usePreferences();
  const currencySymbol = preferences?.currencySymbol ?? "$";

  const setCategoryBudget = useSetCategoryBudget();
  const setGlobalBudget = useSetGlobalBudget();
  const deleteBudget = useDeleteBudget();

  const isSaving = setCategoryBudget.isPending || setGlobalBudget.isPending;

  // Separate global budget from category budgets
  const globalBudget = budgets.find((b) => !b.categoryId) ?? null;
  const categoryBudgets = budgets.filter((b) => !!b.categoryId);

  // Map categoryId → budget
  const budgetedCategoryIds = useMemo(
    () => new Set(categoryBudgets.map((b) => String(b.categoryId))),
    [categoryBudgets],
  );

  // Compute unbudgeted categories (expense type) with their spending
  const expenseCategories = categories.filter(
    (c) => c.categoryType === "expense" || !c.categoryType,
  );
  const unbudgetedCategories = expenseCategories.filter(
    (c) => !budgetedCategoryIds.has(String(c.id)),
  );

  // Spent per category from budget objects (backend pre-computes)
  const spentByCategory = useMemo(() => {
    const map = new Map<string, bigint>();
    for (const b of categoryBudgets) {
      if (b.categoryId != null) {
        map.set(String(b.categoryId), b.spent);
      }
    }
    return map;
  }, [categoryBudgets]);

  // Total spent (sum of all category spending this month)
  const totalSpent = useMemo(
    () => categoryBudgets.reduce((sum, b) => sum + b.spent, 0n),
    [categoryBudgets],
  );

  function getCategoryForBudget(b: Budget): Category | undefined {
    return b.categoryId != null
      ? categories.find((c) => c.id === b.categoryId)
      : undefined;
  }

  const handleSave = async (
    type: "category" | "global",
    categoryId: CategoryId | null,
    limit: bigint,
  ) => {
    try {
      if (type === "global") {
        await setGlobalBudget.mutateAsync({
          month: selectedMonth,
          monthlyLimit: limit,
        });
        toast.success("Global budget saved.");
      } else if (categoryId != null) {
        await setCategoryBudget.mutateAsync({
          categoryId,
          month: selectedMonth,
          monthlyLimit: limit,
        });
        toast.success("Category budget saved.");
      }
      setAddDialogOpen(false);
      setEditTarget(null);
      setPrefillCategory(null);
    } catch {
      toast.error("Failed to save budget.");
    }
  };

  const handleDelete = async () => {
    if (deleteTargetId == null) return;
    try {
      await deleteBudget.mutateAsync(deleteTargetId);
      toast.success("Budget deleted.");
      setDeleteTargetId(null);
    } catch {
      toast.error("Failed to delete budget.");
    }
  };

  const loading = budgetsLoading || catsLoading;

  return (
    <div className="flex flex-col min-h-[calc(100vh-56px)] bg-background">
      {/* Page header */}
      <div className="sticky top-0 z-10 bg-card border-b border-border px-4 py-3 flex items-center justify-between gap-2">
        <h1 className="font-display font-semibold text-foreground text-lg">
          Budgets
        </h1>
        <div className="flex items-center gap-2">
          <MonthSelector value={selectedMonth} onChange={setSelectedMonth} />
          <Button
            size="sm"
            onClick={() => {
              setPrefillCategory(null);
              setAddDialogOpen(true);
            }}
            data-ocid="add-budget-btn"
            className="gap-1.5"
          >
            <Plus className="h-4 w-4" />
            Add
          </Button>
        </div>
      </div>

      <div className="flex-1 px-4 py-5 space-y-6 max-w-2xl mx-auto w-full">
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-28 w-full rounded-xl" />
            ))}
          </div>
        ) : budgets.length === 0 && unbudgetedCategories.length === 0 ? (
          /* Empty state */
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center gap-5 py-20 text-center"
            data-ocid="budget-empty-state"
          >
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
              <PiggyBank className="h-8 w-8 text-primary" />
            </div>
            <div className="space-y-1">
              <p className="font-display font-semibold text-foreground text-lg">
                No budgets yet
              </p>
              <p className="text-sm text-muted-foreground max-w-xs">
                People who budget save an average of{" "}
                <span className="text-primary font-medium">18% more</span> per
                month. Set your first limit and start building that habit.
              </p>
            </div>
            <Button
              onClick={() => setAddDialogOpen(true)}
              data-ocid="empty-add-budget-btn"
              className="gap-2"
            >
              <Plus className="h-4 w-4" />
              Create first budget
            </Button>
          </motion.div>
        ) : (
          <>
            {/* Global budget card */}
            {globalBudget && (
              <section className="space-y-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground px-0.5">
                  Overall
                </h2>
                <AnimatePresence mode="popLayout">
                  <BudgetCard
                    key={String(globalBudget.id)}
                    budget={globalBudget}
                    currencySymbol={currencySymbol}
                    onEdit={setEditTarget}
                    onDelete={setDeleteTargetId}
                  />
                </AnimatePresence>
              </section>
            )}

            {/* Summary row when no global budget */}
            {!globalBudget && categoryBudgets.length > 0 && (
              <div
                className="rounded-xl border bg-card px-4 py-3 flex items-center justify-between"
                data-ocid="budget-summary"
              >
                <div>
                  <p className="text-xs text-muted-foreground">Total spent</p>
                  <p className="font-display font-semibold text-foreground text-xl tabular-nums">
                    {formatCurrency(totalSpent, currencySymbol)}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground text-right">
                  {monthKeyToLabel(selectedMonth)}
                </p>
              </div>
            )}

            {/* Category budgets */}
            {categoryBudgets.length > 0 && (
              <section className="space-y-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground px-0.5">
                  Categories
                </h2>
                <AnimatePresence mode="popLayout">
                  {categoryBudgets.map((b, i) => (
                    <motion.div
                      key={String(b.id)}
                      custom={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <BudgetCard
                        budget={b}
                        category={getCategoryForBudget(b)}
                        currencySymbol={currencySymbol}
                        onEdit={setEditTarget}
                        onDelete={setDeleteTargetId}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </section>
            )}

            {/* Unbudgeted categories */}
            {unbudgetedCategories.length > 0 && (
              <section className="space-y-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground px-0.5">
                  Unbudgeted
                </h2>
                <AnimatePresence mode="popLayout">
                  {unbudgetedCategories.map((cat) => (
                    <UnbudgetedRow
                      key={String(cat.id)}
                      category={cat}
                      spent={spentByCategory.get(String(cat.id)) ?? 0n}
                      currencySymbol={currencySymbol}
                      onAdd={(c) => {
                        setPrefillCategory(c);
                        setAddDialogOpen(true);
                      }}
                    />
                  ))}
                </AnimatePresence>
              </section>
            )}
          </>
        )}
      </div>

      {/* Add / Edit Dialog */}
      <BudgetDialog
        open={addDialogOpen || editTarget != null}
        onClose={() => {
          setAddDialogOpen(false);
          setEditTarget(null);
          setPrefillCategory(null);
        }}
        mode={editTarget ? "edit" : "add"}
        initialCategory={
          editTarget
            ? (editTarget.categoryId ?? null)
            : (prefillCategory?.id ?? null)
        }
        initialLimit={editTarget?.monthlyLimit}
        budgetId={editTarget?.id}
        categories={categories}
        budgetedCategoryIds={budgetedCategoryIds}
        month={selectedMonth}
        currencySymbol={currencySymbol}
        onSave={handleSave}
        isSaving={isSaving}
      />

      {/* Delete confirmation */}
      <AlertDialog
        open={deleteTargetId != null}
        onOpenChange={(open) => !open && setDeleteTargetId(null)}
      >
        <AlertDialogContent data-ocid="delete-budget-dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete budget?</AlertDialogTitle>
            <AlertDialogDescription>
              This will remove the spending limit. Your transaction history is
              not affected.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="delete-cancel">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="delete-confirm"
              disabled={deleteBudget.isPending}
            >
              {deleteBudget.isPending ? "Deleting…" : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
