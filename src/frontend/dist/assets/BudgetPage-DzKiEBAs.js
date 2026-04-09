import { r as reactExports, g as getCurrentMonth, f as useBudgets, h as useCategories, l as usePreferences, j as jsxRuntimeExports, S as Skeleton, i as formatCurrency, q as getBudgetPercent, c as cn } from "./index-FC8DzDuK.js";
import { B as BudgetBar } from "./BudgetBar-DTqJfaNi.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-JsDRRr7i.js";
import { P as Plus, B as Badge, D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, f as DialogDescription, e as DialogFooter } from "./dialog-j2KAsR09.js";
import { B as Button } from "./button-BDk4J-T8.js";
import { L as Label, I as Input } from "./label-B5Ky7Mrw.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D0k0dIj4.js";
import { j as useSetCategoryBudget, k as useSetGlobalBudget, l as useDeleteBudget } from "./mutations-CXRxdmzU.js";
import { u as ue } from "./index-D7BOSH5k.js";
import { m as motion } from "./proxy-Dn3BoEpE.js";
import { c as createLucideIcon } from "./createLucideIcon-BCopO4hW.js";
import { A as AnimatePresence, C as ChevronLeft, T as Trash2 } from "./index-CokgaN6m.js";
import { C as ChevronRight } from "./chevron-right-Buja8DmL.js";
import "./index-BpZlBhzh.js";
import "./index-CfgA0UZI.js";
import "./index-DVi_BFFV.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
];
const Globe = createLucideIcon("globe", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
];
const Pencil = createLucideIcon("pencil", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z",
      key: "1piglc"
    }
  ],
  ["path", { d: "M16 10h.01", key: "1m94wz" }],
  ["path", { d: "M2 8v1a2 2 0 0 0 2 2h1", key: "1env43" }]
];
const PiggyBank = createLucideIcon("piggy-bank", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode);
function parseMonth(key) {
  const [y, m] = key.split("-").map(Number);
  return { year: y, month: m };
}
function monthKeyToLabel(key) {
  const { year, month } = parseMonth(key);
  return new Date(year, month - 1, 1).toLocaleString("en-US", {
    month: "long",
    year: "numeric"
  });
}
function shiftMonth(key, delta) {
  const { year, month } = parseMonth(key);
  const d = new Date(year, month - 1 + delta, 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}
function MonthSelector({
  value,
  onChange
}) {
  const isCurrent = value === getCurrentMonth();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        variant: "ghost",
        size: "icon",
        className: "h-8 w-8",
        onClick: () => onChange(shiftMonth(value, -1)),
        "aria-label": "Previous month",
        "data-ocid": "month-prev",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground min-w-[140px] text-center text-sm", children: monthKeyToLabel(value) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        variant: "ghost",
        size: "icon",
        className: "h-8 w-8",
        onClick: () => onChange(shiftMonth(value, 1)),
        "aria-label": "Next month",
        "data-ocid": "month-next",
        disabled: isCurrent,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
      }
    )
  ] });
}
function BudgetCard({
  budget,
  category,
  currencySymbol,
  onEdit,
  onDelete
}) {
  const percent = getBudgetPercent(budget.spent, budget.monthlyLimit);
  const isOver = percent >= 100;
  const isGlobal = !budget.categoryId;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      layout: true,
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, scale: 0.97 },
      transition: { duration: 0.22, ease: "easeOut" },
      className: cn(
        "rounded-xl border bg-card p-4 space-y-3 transition-smooth",
        isOver && "border-rose-500/40"
      ),
      "data-ocid": "budget-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
            isGlobal ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-primary/15", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "h-4 w-4 text-primary" }) }) : category ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full text-base",
                style: { background: `${category.color}22` },
                children: category.icon ?? "📦"
              }
            ) : null,
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-foreground truncate", children: isGlobal ? "Global Budget" : (category == null ? void 0 : category.name) ?? "Unknown" }),
              isGlobal && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "All categories combined" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 flex-shrink-0", children: [
            isOver && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "destructive",
                className: "text-xs px-2 gap-1",
                "data-ocid": "over-budget-badge",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-3 w-3" }),
                  "Over budget"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                className: "h-7 w-7",
                onClick: () => onEdit(budget),
                "aria-label": "Edit budget",
                "data-ocid": "budget-edit-btn",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-3.5 w-3.5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                className: "h-7 w-7 text-destructive hover:text-destructive",
                onClick: () => onDelete(budget.id),
                "aria-label": "Delete budget",
                "data-ocid": "budget-delete-btn",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          BudgetBar,
          {
            label: isGlobal ? "Overall spending" : (category == null ? void 0 : category.name) ?? "Unknown",
            spent: budget.spent,
            limit: budget.monthlyLimit,
            currencySymbol,
            showIcon: isGlobal ? void 0 : (category == null ? void 0 : category.icon) ?? "📦"
          }
        )
      ]
    }
  );
}
function UnbudgetedRow({
  category,
  spent,
  currencySymbol,
  onAdd
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      layout: true,
      initial: { opacity: 0, y: 4 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0 },
      transition: { duration: 0.18 },
      className: "flex items-center gap-3 rounded-lg bg-muted/30 border border-border/50 px-3 py-2.5",
      "data-ocid": "unbudgeted-row",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-full text-sm",
            style: { background: `${category.color}22` },
            children: category.icon ?? "📦"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: category.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-mono tabular-nums", children: [
            formatCurrency(spent, currencySymbol),
            " spent"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "ghost",
            size: "sm",
            className: "text-xs text-muted-foreground hover:text-foreground flex-shrink-0",
            onClick: () => onAdd(category),
            "data-ocid": "unbudgeted-add-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3 w-3 mr-1" }),
              "Set budget"
            ]
          }
        )
      ]
    }
  );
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
  isSaving
}) {
  const [budgetMode, setBudgetMode] = reactExports.useState(
    initialCategory != null ? "category" : "global"
  );
  const [selectedCategoryId, setSelectedCategoryId] = reactExports.useState(
    initialCategory != null ? String(initialCategory) : ""
  );
  const [limitStr, setLimitStr] = reactExports.useState(
    initialLimit != null ? String(Number(initialLimit) / 100) : ""
  );
  const handleOpenChange = (v) => {
    if (!v) onClose();
  };
  const availableCategories = mode === "add" ? categories.filter((c) => !budgetedCategoryIds.has(String(c.id))) : categories;
  const handleSave = () => {
    const limitNum = Number.parseFloat(limitStr);
    if (!Number.isFinite(limitNum) || limitNum <= 0) {
      ue.error("Please enter a valid limit amount.");
      return;
    }
    if (budgetMode === "category" && !selectedCategoryId) {
      ue.error("Please select a category.");
      return;
    }
    const limitBigInt = BigInt(Math.round(limitNum * 100));
    const catId = budgetMode === "category" ? BigInt(selectedCategoryId) : null;
    onSave(budgetMode, catId, limitBigInt);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: handleOpenChange, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-sm", "data-ocid": "budget-dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: mode === "add" ? "Add Budget" : "Edit Budget" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogDescription, { children: [
        "Set a monthly spending limit for ",
        monthKeyToLabel(month),
        "."
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-1", children: [
      mode === "add" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Budget type" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: budgetMode === "category" ? "default" : "outline",
              size: "sm",
              className: "flex-1",
              onClick: () => setBudgetMode("category"),
              "data-ocid": "budget-type-category",
              children: "Category"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: budgetMode === "global" ? "default" : "outline",
              size: "sm",
              className: "flex-1",
              onClick: () => setBudgetMode("global"),
              "data-ocid": "budget-type-global",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "h-3.5 w-3.5 mr-1.5" }),
                "Global"
              ]
            }
          )
        ] })
      ] }),
      budgetMode === "category" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "budget-category", children: "Category" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: selectedCategoryId,
            onValueChange: setSelectedCategoryId,
            disabled: mode === "edit",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  id: "budget-category",
                  "data-ocid": "budget-category-select",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select category..." })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                availableCategories.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: String(c.id), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: c.icon ?? "📦" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: c.name })
                ] }) }, String(c.id))),
                availableCategories.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "_none", disabled: true, children: "All categories budgeted" })
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "budget-limit", children: [
          "Monthly limit (",
          currencySymbol,
          ")"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "budget-limit",
            type: "number",
            min: "0.01",
            step: "0.01",
            placeholder: "e.g. 500.00",
            value: limitStr,
            onChange: (e) => setLimitStr(e.target.value),
            "data-ocid": "budget-limit-input"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: onClose, "data-ocid": "budget-cancel", children: "Cancel" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          onClick: handleSave,
          disabled: isSaving,
          "data-ocid": "budget-save",
          children: isSaving ? "Saving…" : mode === "add" ? "Add budget" : "Save changes"
        }
      )
    ] })
  ] }) });
}
function BudgetPage() {
  const [selectedMonth, setSelectedMonth] = reactExports.useState(getCurrentMonth());
  const [addDialogOpen, setAddDialogOpen] = reactExports.useState(false);
  const [editTarget, setEditTarget] = reactExports.useState(null);
  const [deleteTargetId, setDeleteTargetId] = reactExports.useState(null);
  const [prefillCategory, setPrefillCategory] = reactExports.useState(null);
  const { data: budgets = [], isLoading: budgetsLoading } = useBudgets(selectedMonth);
  const { data: categories = [], isLoading: catsLoading } = useCategories();
  const { data: preferences } = usePreferences();
  const currencySymbol = (preferences == null ? void 0 : preferences.currencySymbol) ?? "$";
  const setCategoryBudget = useSetCategoryBudget();
  const setGlobalBudget = useSetGlobalBudget();
  const deleteBudget = useDeleteBudget();
  const isSaving = setCategoryBudget.isPending || setGlobalBudget.isPending;
  const globalBudget = budgets.find((b) => !b.categoryId) ?? null;
  const categoryBudgets = budgets.filter((b) => !!b.categoryId);
  const budgetedCategoryIds = reactExports.useMemo(
    () => new Set(categoryBudgets.map((b) => String(b.categoryId))),
    [categoryBudgets]
  );
  const expenseCategories = categories.filter(
    (c) => c.categoryType === "expense" || !c.categoryType
  );
  const unbudgetedCategories = expenseCategories.filter(
    (c) => !budgetedCategoryIds.has(String(c.id))
  );
  const spentByCategory = reactExports.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    for (const b of categoryBudgets) {
      if (b.categoryId != null) {
        map.set(String(b.categoryId), b.spent);
      }
    }
    return map;
  }, [categoryBudgets]);
  const totalSpent = reactExports.useMemo(
    () => categoryBudgets.reduce((sum, b) => sum + b.spent, 0n),
    [categoryBudgets]
  );
  function getCategoryForBudget(b) {
    return b.categoryId != null ? categories.find((c) => c.id === b.categoryId) : void 0;
  }
  const handleSave = async (type, categoryId, limit) => {
    try {
      if (type === "global") {
        await setGlobalBudget.mutateAsync({
          month: selectedMonth,
          monthlyLimit: limit
        });
        ue.success("Global budget saved.");
      } else if (categoryId != null) {
        await setCategoryBudget.mutateAsync({
          categoryId,
          month: selectedMonth,
          monthlyLimit: limit
        });
        ue.success("Category budget saved.");
      }
      setAddDialogOpen(false);
      setEditTarget(null);
      setPrefillCategory(null);
    } catch {
      ue.error("Failed to save budget.");
    }
  };
  const handleDelete = async () => {
    if (deleteTargetId == null) return;
    try {
      await deleteBudget.mutateAsync(deleteTargetId);
      ue.success("Budget deleted.");
      setDeleteTargetId(null);
    } catch {
      ue.error("Failed to delete budget.");
    }
  };
  const loading = budgetsLoading || catsLoading;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col min-h-[calc(100vh-56px)] bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky top-0 z-10 bg-card border-b border-border px-4 py-3 flex items-center justify-between gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-semibold text-foreground text-lg", children: "Budgets" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MonthSelector, { value: selectedMonth, onChange: setSelectedMonth }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            onClick: () => {
              setPrefillCategory(null);
              setAddDialogOpen(true);
            },
            "data-ocid": "add-budget-btn",
            className: "gap-1.5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
              "Add"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 px-4 py-5 space-y-6 max-w-2xl mx-auto w-full", children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 w-full rounded-xl" }, i)) }) : budgets.length === 0 && unbudgetedCategories.length === 0 ? (
      /* Empty state */
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          className: "flex flex-col items-center justify-center gap-5 py-20 text-center",
          "data-ocid": "budget-empty-state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PiggyBank, { className: "h-8 w-8 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-lg", children: "No budgets yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground max-w-xs", children: [
                "People who budget save an average of",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-medium", children: "18% more" }),
                " per month. Set your first limit and start building that habit."
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: () => setAddDialogOpen(true),
                "data-ocid": "empty-add-budget-btn",
                className: "gap-2",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
                  "Create first budget"
                ]
              }
            )
          ]
        }
      )
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      globalBudget && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground px-0.5", children: "Overall" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          BudgetCard,
          {
            budget: globalBudget,
            currencySymbol,
            onEdit: setEditTarget,
            onDelete: setDeleteTargetId
          },
          String(globalBudget.id)
        ) })
      ] }),
      !globalBudget && categoryBudgets.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl border bg-card px-4 py-3 flex items-center justify-between",
          "data-ocid": "budget-summary",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Total spent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-xl tabular-nums", children: formatCurrency(totalSpent, currencySymbol) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-right", children: monthKeyToLabel(selectedMonth) })
          ]
        }
      ),
      categoryBudgets.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground px-0.5", children: "Categories" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", children: categoryBudgets.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            custom: i,
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: i * 0.05 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              BudgetCard,
              {
                budget: b,
                category: getCategoryForBudget(b),
                currencySymbol,
                onEdit: setEditTarget,
                onDelete: setDeleteTargetId
              }
            )
          },
          String(b.id)
        )) })
      ] }),
      unbudgetedCategories.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground px-0.5", children: "Unbudgeted" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", children: unbudgetedCategories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          UnbudgetedRow,
          {
            category: cat,
            spent: spentByCategory.get(String(cat.id)) ?? 0n,
            currencySymbol,
            onAdd: (c) => {
              setPrefillCategory(c);
              setAddDialogOpen(true);
            }
          },
          String(cat.id)
        )) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      BudgetDialog,
      {
        open: addDialogOpen || editTarget != null,
        onClose: () => {
          setAddDialogOpen(false);
          setEditTarget(null);
          setPrefillCategory(null);
        },
        mode: editTarget ? "edit" : "add",
        initialCategory: editTarget ? editTarget.categoryId ?? null : (prefillCategory == null ? void 0 : prefillCategory.id) ?? null,
        initialLimit: editTarget == null ? void 0 : editTarget.monthlyLimit,
        budgetId: editTarget == null ? void 0 : editTarget.id,
        categories,
        budgetedCategoryIds,
        month: selectedMonth,
        currencySymbol,
        onSave: handleSave,
        isSaving
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: deleteTargetId != null,
        onOpenChange: (open) => !open && setDeleteTargetId(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "delete-budget-dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete budget?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "This will remove the spending limit. Your transaction history is not affected." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "delete-cancel", children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: handleDelete,
                className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                "data-ocid": "delete-confirm",
                disabled: deleteBudget.isPending,
                children: deleteBudget.isPending ? "Deleting…" : "Delete"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  BudgetPage as default
};
