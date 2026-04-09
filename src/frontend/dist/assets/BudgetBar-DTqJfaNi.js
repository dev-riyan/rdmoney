import { j as jsxRuntimeExports, c as cn, i as formatCurrency, q as getBudgetPercent, s as getBudgetColor } from "./index-FC8DzDuK.js";
const colorMap = {
  success: {
    bar: "bg-emerald-500",
    text: "text-emerald-400",
    bg: "bg-emerald-500/10"
  },
  warning: {
    bar: "bg-amber-400",
    text: "text-amber-400",
    bg: "bg-amber-400/10"
  },
  destructive: {
    bar: "bg-rose-500",
    text: "text-rose-400",
    bg: "bg-rose-500/10"
  }
};
function BudgetBar({
  label,
  spent,
  limit,
  currencySymbol = "$",
  className,
  showIcon
}) {
  const percent = getBudgetPercent(spent, limit);
  const status = getBudgetColor(percent);
  const colors = colorMap[status];
  const remaining = limit - spent;
  const isOverBudget = spent > limit;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("space-y-2", className), "data-ocid": "budget-bar", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
        showIcon && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: cn(
              "flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-full text-sm",
              colors.bg
            ),
            children: showIcon
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground truncate", children: label })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "span",
        {
          className: cn(
            "text-xs font-mono tabular-nums font-medium flex-shrink-0",
            colors.text
          ),
          children: [
            percent,
            "%"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "relative h-2 rounded-full bg-muted overflow-hidden",
        role: "progressbar",
        "aria-valuenow": percent,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-label": `${label} budget ${percent}%`,
        tabIndex: 0,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "h-full rounded-full transition-all duration-500 ease-out",
              colors.bar
            ),
            style: { width: `${Math.min(percent, 100)}%` }
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono tabular-nums", children: [
        formatCurrency(spent, currencySymbol),
        " spent"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono tabular-nums", children: [
        isOverBudget ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-rose-400", children: [
          formatCurrency(spent - limit, currencySymbol),
          " over"
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          formatCurrency(remaining, currencySymbol),
          " left"
        ] }),
        " / ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: formatCurrency(limit, currencySymbol) })
      ] })
    ] })
  ] });
}
export {
  BudgetBar as B
};
