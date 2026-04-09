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
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCategories, useTransactions } from "@/lib/backend";
import {
  useCreateCategory,
  useDeleteCategory,
  useUpdateCategory,
} from "@/lib/mutations";
import { cn } from "@/lib/utils";
import type {
  Category,
  CategoryId,
  CreateCategoryArgs,
  UpdateCategoryArgs,
} from "@/types";
import { Plus, ShoppingBag, Tag } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

// ── Constants ─────────────────────────────────────────────────────────────────

const PRESET_COLORS = [
  "#ef4444", // red
  "#f97316", // orange
  "#eab308", // yellow
  "#22c55e", // green
  "#06b6d4", // cyan
  "#3b82f6", // blue
  "#a855f7", // purple
  "#ec4899", // pink
];

const FINANCE_EMOJIS = [
  "🍔",
  "🚗",
  "🛒",
  "🏥",
  "🎬",
  "✈️",
  "🏠",
  "📚",
  "💼",
  "⚽",
  "🎮",
  "💊",
  "🐾",
  "☕",
  "🍺",
  "💇",
  "🔧",
  "📱",
  "🎁",
  "💡",
];

// Default categories that ship with the app (not deletable)
const DEFAULT_CATEGORY_NAMES = new Set([
  "Food",
  "Transport",
  "Shopping",
  "Health",
  "Entertainment",
]);

// ── Types ─────────────────────────────────────────────────────────────────────

interface CategoryFormState {
  name: string;
  categoryType: "expense" | "income";
  color: string;
  icon: string;
}

// ── Sub-components ────────────────────────────────────────────────────────────

function CategorySkeletons() {
  return (
    <div className="space-y-2">
      {[1, 2, 3, 4].map((i) => (
        <Skeleton key={i} className="h-16 w-full rounded-xl" />
      ))}
    </div>
  );
}

interface EmptyStateProps {
  type: "expense" | "income";
  onAdd: () => void;
}

function EmptyState({ type, onAdd }: EmptyStateProps) {
  return (
    <div
      className="flex flex-col items-center justify-center py-16 gap-4 text-center"
      data-ocid="categories-empty-state"
    >
      <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center text-2xl">
        {type === "expense" ? (
          <ShoppingBag className="w-7 h-7 text-muted-foreground" />
        ) : (
          <Tag className="w-7 h-7 text-muted-foreground" />
        )}
      </div>
      <div>
        <p className="text-sm font-medium text-foreground">
          No {type} categories
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Create your first {type} category to organize your finances
        </p>
      </div>
      <Button
        size="sm"
        variant="outline"
        onClick={onAdd}
        data-ocid="empty-state-add-btn"
        className="gap-1.5"
      >
        <Plus className="w-3.5 h-3.5" />
        Add category
      </Button>
    </div>
  );
}

interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
}

function ColorPicker({ value, onChange }: ColorPickerProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {PRESET_COLORS.map((color) => (
        <button
          key={color}
          type="button"
          aria-label={`Select color ${color}`}
          onClick={() => onChange(color)}
          className={cn(
            "w-8 h-8 rounded-full transition-smooth border-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            value === color
              ? "border-foreground scale-110"
              : "border-transparent",
          )}
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
  );
}

interface EmojiPickerProps {
  value: string;
  onChange: (emoji: string) => void;
}

function EmojiPicker({ value, onChange }: EmojiPickerProps) {
  return (
    <div className="grid grid-cols-10 gap-1">
      {FINANCE_EMOJIS.map((emoji) => (
        <button
          key={emoji}
          type="button"
          aria-label={`Select ${emoji}`}
          onClick={() => onChange(emoji)}
          className={cn(
            "w-8 h-8 rounded-lg text-base flex items-center justify-center transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            value === emoji
              ? "bg-primary/20 ring-1 ring-primary"
              : "hover:bg-muted",
          )}
        >
          {emoji}
        </button>
      ))}
    </div>
  );
}

interface TypeToggleProps {
  value: "expense" | "income";
  onChange: (type: "expense" | "income") => void;
}

function TypeToggle({ value, onChange }: TypeToggleProps) {
  return (
    <div className="flex rounded-lg border border-border overflow-hidden">
      <button
        type="button"
        onClick={() => onChange("expense")}
        className={cn(
          "flex-1 py-1.5 text-sm font-medium transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          value === "expense"
            ? "bg-destructive/15 text-destructive"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        Expense
      </button>
      <button
        type="button"
        onClick={() => onChange("income")}
        className={cn(
          "flex-1 py-1.5 text-sm font-medium transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          value === "income"
            ? "bg-primary/15 text-primary"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        Income
      </button>
    </div>
  );
}

interface CategoryRowProps {
  category: Category;
  usageCount: number;
  isDefault: boolean;
  onEdit: (cat: Category) => void;
  onDelete: (cat: Category) => void;
}

function CategoryRow({
  category,
  usageCount,
  isDefault,
  onEdit,
  onDelete,
}: CategoryRowProps) {
  return (
    <div
      className={cn(
        "group relative flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-card",
        "transition-smooth hover:bg-muted/40",
      )}
      data-ocid="category-row"
    >
      {/* Clickable overlay for edit (covers full row except delete button) */}
      {!isDefault && (
        <button
          type="button"
          className="absolute inset-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`Edit ${category.name} category`}
          onClick={() => onEdit(category)}
        />
      )}
      {/* Color dot */}
      <div
        className="w-3 h-3 rounded-full flex-shrink-0 relative pointer-events-none"
        style={{ backgroundColor: category.color || "#94a3b8" }}
      />
      {/* Emoji icon */}
      <div className="text-xl w-8 flex-shrink-0 text-center leading-none relative pointer-events-none">
        {category.icon || "📦"}
      </div>
      {/* Name & badge */}
      <div className="flex-1 min-w-0 relative pointer-events-none">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-foreground truncate">
            {category.name}
          </span>
          {isDefault && (
            <Badge
              variant="secondary"
              className="text-[10px] px-1.5 py-0 h-4 shrink-0"
            >
              default
            </Badge>
          )}
        </div>
        <span className="text-xs text-muted-foreground">
          {usageCount} {usageCount === 1 ? "transaction" : "transactions"}
        </span>
      </div>
      {/* Delete button — sits above the overlay via z-index */}
      {!isDefault && (
        <button
          type="button"
          aria-label={`Delete ${category.name}`}
          data-ocid="category-delete-btn"
          onClick={() => onDelete(category)}
          className="relative z-10 opacity-0 group-hover:opacity-100 transition-smooth p-1.5 rounded-lg hover:bg-destructive/10 hover:text-destructive text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          ×
        </button>
      )}
    </div>
  );
}

// ── Category Form Dialog ──────────────────────────────────────────────────────

interface CategoryDialogProps {
  open: boolean;
  onClose: () => void;
  editCategory?: Category | null;
  defaultType?: "expense" | "income";
}

function CategoryDialog({
  open,
  onClose,
  editCategory,
  defaultType = "expense",
}: CategoryDialogProps) {
  const [form, setForm] = useState<CategoryFormState>(() => ({
    name: editCategory?.name ?? "",
    categoryType:
      (editCategory?.categoryType as "expense" | "income") ?? defaultType,
    color: editCategory?.color ?? PRESET_COLORS[0],
    icon: editCategory?.icon ?? "🍔",
  }));

  const createMutation = useCreateCategory();
  const updateMutation = useUpdateCategory();

  const isEdit = !!editCategory;
  const isPending = createMutation.isPending || updateMutation.isPending;

  const resetForm = (cat?: Category | null, type?: "expense" | "income") => {
    setForm({
      name: cat?.name ?? "",
      categoryType:
        (cat?.categoryType as "expense" | "income") ?? type ?? "expense",
      color: cat?.color ?? PRESET_COLORS[0],
      icon: cat?.icon ?? "🍔",
    });
  };

  const handleOpenChange = (o: boolean) => {
    if (!o) onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Category name is required");
      return;
    }
    try {
      if (isEdit && editCategory) {
        const args: UpdateCategoryArgs = {
          id: editCategory.id,
          name: form.name.trim(),
          categoryType: form.categoryType,
          color: form.color,
          icon: form.icon,
        };
        await updateMutation.mutateAsync(args);
        toast.success("Category updated");
      } else {
        const args: CreateCategoryArgs = {
          name: form.name.trim(),
          categoryType: form.categoryType,
          color: form.color,
          icon: form.icon,
        };
        await createMutation.mutateAsync(args);
        toast.success("Category created");
        resetForm(null, defaultType);
      }
      onClose();
    } catch {
      toast.error(
        isEdit ? "Failed to update category" : "Failed to create category",
      );
    }
  };

  // Reset form when editCategory changes (different category selected for editing)
  useEffect(() => {
    setForm({
      name: editCategory?.name ?? "",
      categoryType:
        (editCategory?.categoryType as "expense" | "income") ?? defaultType,
      color: editCategory?.color ?? PRESET_COLORS[0],
      icon: editCategory?.icon ?? "🍔",
    });
  }, [editCategory, defaultType]);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-sm" data-ocid="category-dialog">
        <DialogHeader>
          <DialogTitle className="font-display">
            {isEdit ? "Edit category" : "New category"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-5 pt-1">
          {/* Name */}
          <div className="space-y-1.5">
            <Label
              htmlFor="cat-name"
              className="text-xs uppercase tracking-wide text-muted-foreground"
            >
              Name
            </Label>
            <Input
              id="cat-name"
              placeholder="e.g. Groceries"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              data-ocid="category-name-input"
              autoFocus
              maxLength={40}
            />
          </div>

          {/* Type toggle (only on create) */}
          {!isEdit && (
            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                Type
              </Label>
              <TypeToggle
                value={form.categoryType}
                onChange={(t) => setForm((f) => ({ ...f, categoryType: t }))}
              />
            </div>
          )}

          {/* Color */}
          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-wide text-muted-foreground">
              Color
            </Label>
            <ColorPicker
              value={form.color}
              onChange={(c) => setForm((f) => ({ ...f, color: c }))}
            />
          </div>

          {/* Icon */}
          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-wide text-muted-foreground">
              Icon
            </Label>
            <EmojiPicker
              value={form.icon}
              onChange={(emoji) => setForm((f) => ({ ...f, icon: emoji }))}
            />
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              disabled={isPending}
              data-ocid="category-dialog-cancel"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending || !form.name.trim()}
              data-ocid="category-dialog-save"
            >
              {isPending ? "Saving…" : isEdit ? "Save changes" : "Create"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ── Delete Confirm Dialog ─────────────────────────────────────────────────────

interface DeleteDialogProps {
  category: Category | null;
  usageCount: number;
  onClose: () => void;
  onConfirm: (id: CategoryId) => void;
  isPending: boolean;
}

function DeleteDialog({
  category,
  usageCount,
  onClose,
  onConfirm,
  isPending,
}: DeleteDialogProps) {
  return (
    <AlertDialog open={!!category} onOpenChange={(o) => !o && onClose()}>
      <AlertDialogContent data-ocid="category-delete-dialog">
        <AlertDialogHeader>
          <AlertDialogTitle>Delete "{category?.name}"?</AlertDialogTitle>
          <AlertDialogDescription>
            {usageCount > 0
              ? `This category is used in ${usageCount} ${usageCount === 1 ? "transaction" : "transactions"}. Deleting it will remove the category reference from those transactions.`
              : "This category has no transactions and can be safely deleted."}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            onClick={onClose}
            data-ocid="category-delete-cancel"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={() => category && onConfirm(category.id)}
            disabled={isPending}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            data-ocid="category-delete-confirm"
          >
            {isPending ? "Deleting…" : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

// ── Category List ─────────────────────────────────────────────────────────────

interface CategoryListProps {
  categories: Category[];
  usageMap: Map<string, number>;
  type: "expense" | "income";
  onEdit: (cat: Category) => void;
  onDelete: (cat: Category) => void;
  onAdd: () => void;
}

function CategoryList({
  categories,
  usageMap,
  type,
  onEdit,
  onDelete,
  onAdd,
}: CategoryListProps) {
  const filtered = categories.filter((c) => c.categoryType === type);

  if (filtered.length === 0) {
    return <EmptyState type={type} onAdd={onAdd} />;
  }

  return (
    <div className="space-y-2" data-ocid={`category-list-${type}`}>
      {filtered.map((cat) => (
        <CategoryRow
          key={String(cat.id)}
          category={cat}
          usageCount={usageMap.get(String(cat.id)) ?? 0}
          isDefault={DEFAULT_CATEGORY_NAMES.has(cat.name)}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function CategoriesPage() {
  const [activeTab, setActiveTab] = useState<"expense" | "income">("expense");
  const [createOpen, setCreateOpen] = useState(false);
  const [editCategory, setEditCategory] = useState<Category | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);

  const { data: categories = [], isLoading: catsLoading } = useCategories();
  const { data: transactions = [], isLoading: txLoading } =
    useTransactions(null);
  const deleteMutation = useDeleteCategory();

  // Build usage count map: categoryId → count
  const usageMap = useMemo(() => {
    const map = new Map<string, number>();
    for (const tx of transactions) {
      const key = String(tx.categoryId);
      map.set(key, (map.get(key) ?? 0) + 1);
    }
    return map;
  }, [transactions]);

  const deleteUsageCount = deleteTarget
    ? (usageMap.get(String(deleteTarget.id)) ?? 0)
    : 0;

  const handleDelete = async (id: CategoryId) => {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Category deleted");
      setDeleteTarget(null);
    } catch {
      toast.error("Failed to delete category");
    }
  };

  const handleAddClick = () => {
    setCreateOpen(true);
  };

  const isLoading = catsLoading || txLoading;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-6 pb-4">
        <div>
          <h1 className="text-xl font-display font-semibold text-foreground tracking-tight">
            Categories
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            {categories.length} total
          </p>
        </div>
        <Button
          size="sm"
          onClick={handleAddClick}
          className="gap-1.5"
          data-ocid="categories-add-btn"
        >
          <Plus className="w-4 h-4" />
          Add
        </Button>
      </div>

      {/* Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as "expense" | "income")}
        className="flex flex-col flex-1 px-5"
        data-ocid="categories-tabs"
      >
        <TabsList className="w-full mb-4">
          <TabsTrigger
            value="expense"
            className="flex-1"
            data-ocid="tab-expense"
          >
            Expense
          </TabsTrigger>
          <TabsTrigger value="income" className="flex-1" data-ocid="tab-income">
            Income
          </TabsTrigger>
        </TabsList>

        <TabsContent
          value="expense"
          className="mt-0 flex-1 overflow-y-auto pb-6"
        >
          {isLoading ? (
            <CategorySkeletons />
          ) : (
            <CategoryList
              categories={categories}
              usageMap={usageMap}
              type="expense"
              onEdit={(cat) => setEditCategory(cat)}
              onDelete={(cat) => setDeleteTarget(cat)}
              onAdd={handleAddClick}
            />
          )}
        </TabsContent>

        <TabsContent
          value="income"
          className="mt-0 flex-1 overflow-y-auto pb-6"
        >
          {isLoading ? (
            <CategorySkeletons />
          ) : (
            <CategoryList
              categories={categories}
              usageMap={usageMap}
              type="income"
              onEdit={(cat) => setEditCategory(cat)}
              onDelete={(cat) => setDeleteTarget(cat)}
              onAdd={handleAddClick}
            />
          )}
        </TabsContent>
      </Tabs>

      {/* Create Dialog */}
      <CategoryDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        defaultType={activeTab}
      />

      {/* Edit Dialog */}
      <CategoryDialog
        open={!!editCategory}
        onClose={() => setEditCategory(null)}
        editCategory={editCategory}
      />

      {/* Delete Confirmation */}
      <DeleteDialog
        category={deleteTarget}
        usageCount={deleteUsageCount}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        isPending={deleteMutation.isPending}
      />
    </div>
  );
}
