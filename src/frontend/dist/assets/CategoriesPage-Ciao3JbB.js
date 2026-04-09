import { r as reactExports, j as jsxRuntimeExports, c as cn, h as useCategories, n as useTransactions, S as Skeleton } from "./index-FC8DzDuK.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-JsDRRr7i.js";
import { d as Presence, P as Plus, D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, e as DialogFooter, B as Badge } from "./dialog-j2KAsR09.js";
import { B as Button } from "./button-BDk4J-T8.js";
import { L as Label, I as Input } from "./label-B5Ky7Mrw.js";
import { u as useId, P as Primitive, c as composeEventHandlers, a as createContextScope, b as useControllableState, d as useCallbackRef } from "./index-BpZlBhzh.js";
import { c as createCollection, u as useDirection } from "./index-DVi_BFFV.js";
import { u as useComposedRefs } from "./index-CfgA0UZI.js";
import { g as useDeleteCategory, h as useCreateCategory, i as useUpdateCategory } from "./mutations-CXRxdmzU.js";
import { u as ue } from "./index-D7BOSH5k.js";
import { c as createLucideIcon } from "./createLucideIcon-BCopO4hW.js";
import { T as Tag } from "./tag-BDPlbTq2.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z", key: "hou9p0" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M16 10a4 4 0 0 1-8 0", key: "1ltviw" }]
];
const ShoppingBag = createLucideIcon("shopping-bag", __iconNode);
var ENTRY_FOCUS = "rovingFocusGroup.onEntryFocus";
var EVENT_OPTIONS = { bubbles: false, cancelable: true };
var GROUP_NAME = "RovingFocusGroup";
var [Collection, useCollection, createCollectionScope] = createCollection(GROUP_NAME);
var [createRovingFocusGroupContext, createRovingFocusGroupScope] = createContextScope(
  GROUP_NAME,
  [createCollectionScope]
);
var [RovingFocusProvider, useRovingFocusContext] = createRovingFocusGroupContext(GROUP_NAME);
var RovingFocusGroup = reactExports.forwardRef(
  (props, forwardedRef) => {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Collection.Provider, { scope: props.__scopeRovingFocusGroup, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Collection.Slot, { scope: props.__scopeRovingFocusGroup, children: /* @__PURE__ */ jsxRuntimeExports.jsx(RovingFocusGroupImpl, { ...props, ref: forwardedRef }) }) });
  }
);
RovingFocusGroup.displayName = GROUP_NAME;
var RovingFocusGroupImpl = reactExports.forwardRef((props, forwardedRef) => {
  const {
    __scopeRovingFocusGroup,
    orientation,
    loop = false,
    dir,
    currentTabStopId: currentTabStopIdProp,
    defaultCurrentTabStopId,
    onCurrentTabStopIdChange,
    onEntryFocus,
    preventScrollOnEntryFocus = false,
    ...groupProps
  } = props;
  const ref = reactExports.useRef(null);
  const composedRefs = useComposedRefs(forwardedRef, ref);
  const direction = useDirection(dir);
  const [currentTabStopId, setCurrentTabStopId] = useControllableState({
    prop: currentTabStopIdProp,
    defaultProp: defaultCurrentTabStopId ?? null,
    onChange: onCurrentTabStopIdChange,
    caller: GROUP_NAME
  });
  const [isTabbingBackOut, setIsTabbingBackOut] = reactExports.useState(false);
  const handleEntryFocus = useCallbackRef(onEntryFocus);
  const getItems = useCollection(__scopeRovingFocusGroup);
  const isClickFocusRef = reactExports.useRef(false);
  const [focusableItemsCount, setFocusableItemsCount] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const node = ref.current;
    if (node) {
      node.addEventListener(ENTRY_FOCUS, handleEntryFocus);
      return () => node.removeEventListener(ENTRY_FOCUS, handleEntryFocus);
    }
  }, [handleEntryFocus]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    RovingFocusProvider,
    {
      scope: __scopeRovingFocusGroup,
      orientation,
      dir: direction,
      loop,
      currentTabStopId,
      onItemFocus: reactExports.useCallback(
        (tabStopId) => setCurrentTabStopId(tabStopId),
        [setCurrentTabStopId]
      ),
      onItemShiftTab: reactExports.useCallback(() => setIsTabbingBackOut(true), []),
      onFocusableItemAdd: reactExports.useCallback(
        () => setFocusableItemsCount((prevCount) => prevCount + 1),
        []
      ),
      onFocusableItemRemove: reactExports.useCallback(
        () => setFocusableItemsCount((prevCount) => prevCount - 1),
        []
      ),
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Primitive.div,
        {
          tabIndex: isTabbingBackOut || focusableItemsCount === 0 ? -1 : 0,
          "data-orientation": orientation,
          ...groupProps,
          ref: composedRefs,
          style: { outline: "none", ...props.style },
          onMouseDown: composeEventHandlers(props.onMouseDown, () => {
            isClickFocusRef.current = true;
          }),
          onFocus: composeEventHandlers(props.onFocus, (event) => {
            const isKeyboardFocus = !isClickFocusRef.current;
            if (event.target === event.currentTarget && isKeyboardFocus && !isTabbingBackOut) {
              const entryFocusEvent = new CustomEvent(ENTRY_FOCUS, EVENT_OPTIONS);
              event.currentTarget.dispatchEvent(entryFocusEvent);
              if (!entryFocusEvent.defaultPrevented) {
                const items = getItems().filter((item) => item.focusable);
                const activeItem = items.find((item) => item.active);
                const currentItem = items.find((item) => item.id === currentTabStopId);
                const candidateItems = [activeItem, currentItem, ...items].filter(
                  Boolean
                );
                const candidateNodes = candidateItems.map((item) => item.ref.current);
                focusFirst(candidateNodes, preventScrollOnEntryFocus);
              }
            }
            isClickFocusRef.current = false;
          }),
          onBlur: composeEventHandlers(props.onBlur, () => setIsTabbingBackOut(false))
        }
      )
    }
  );
});
var ITEM_NAME = "RovingFocusGroupItem";
var RovingFocusGroupItem = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeRovingFocusGroup,
      focusable = true,
      active = false,
      tabStopId,
      children,
      ...itemProps
    } = props;
    const autoId = useId();
    const id = tabStopId || autoId;
    const context = useRovingFocusContext(ITEM_NAME, __scopeRovingFocusGroup);
    const isCurrentTabStop = context.currentTabStopId === id;
    const getItems = useCollection(__scopeRovingFocusGroup);
    const { onFocusableItemAdd, onFocusableItemRemove, currentTabStopId } = context;
    reactExports.useEffect(() => {
      if (focusable) {
        onFocusableItemAdd();
        return () => onFocusableItemRemove();
      }
    }, [focusable, onFocusableItemAdd, onFocusableItemRemove]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Collection.ItemSlot,
      {
        scope: __scopeRovingFocusGroup,
        id,
        focusable,
        active,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.span,
          {
            tabIndex: isCurrentTabStop ? 0 : -1,
            "data-orientation": context.orientation,
            ...itemProps,
            ref: forwardedRef,
            onMouseDown: composeEventHandlers(props.onMouseDown, (event) => {
              if (!focusable) event.preventDefault();
              else context.onItemFocus(id);
            }),
            onFocus: composeEventHandlers(props.onFocus, () => context.onItemFocus(id)),
            onKeyDown: composeEventHandlers(props.onKeyDown, (event) => {
              if (event.key === "Tab" && event.shiftKey) {
                context.onItemShiftTab();
                return;
              }
              if (event.target !== event.currentTarget) return;
              const focusIntent = getFocusIntent(event, context.orientation, context.dir);
              if (focusIntent !== void 0) {
                if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
                event.preventDefault();
                const items = getItems().filter((item) => item.focusable);
                let candidateNodes = items.map((item) => item.ref.current);
                if (focusIntent === "last") candidateNodes.reverse();
                else if (focusIntent === "prev" || focusIntent === "next") {
                  if (focusIntent === "prev") candidateNodes.reverse();
                  const currentIndex = candidateNodes.indexOf(event.currentTarget);
                  candidateNodes = context.loop ? wrapArray(candidateNodes, currentIndex + 1) : candidateNodes.slice(currentIndex + 1);
                }
                setTimeout(() => focusFirst(candidateNodes));
              }
            }),
            children: typeof children === "function" ? children({ isCurrentTabStop, hasTabStop: currentTabStopId != null }) : children
          }
        )
      }
    );
  }
);
RovingFocusGroupItem.displayName = ITEM_NAME;
var MAP_KEY_TO_FOCUS_INTENT = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function getDirectionAwareKey(key, dir) {
  if (dir !== "rtl") return key;
  return key === "ArrowLeft" ? "ArrowRight" : key === "ArrowRight" ? "ArrowLeft" : key;
}
function getFocusIntent(event, orientation, dir) {
  const key = getDirectionAwareKey(event.key, dir);
  if (orientation === "vertical" && ["ArrowLeft", "ArrowRight"].includes(key)) return void 0;
  if (orientation === "horizontal" && ["ArrowUp", "ArrowDown"].includes(key)) return void 0;
  return MAP_KEY_TO_FOCUS_INTENT[key];
}
function focusFirst(candidates, preventScroll = false) {
  const PREVIOUSLY_FOCUSED_ELEMENT = document.activeElement;
  for (const candidate of candidates) {
    if (candidate === PREVIOUSLY_FOCUSED_ELEMENT) return;
    candidate.focus({ preventScroll });
    if (document.activeElement !== PREVIOUSLY_FOCUSED_ELEMENT) return;
  }
}
function wrapArray(array, startIndex) {
  return array.map((_, index) => array[(startIndex + index) % array.length]);
}
var Root = RovingFocusGroup;
var Item = RovingFocusGroupItem;
var TABS_NAME = "Tabs";
var [createTabsContext] = createContextScope(TABS_NAME, [
  createRovingFocusGroupScope
]);
var useRovingFocusGroupScope = createRovingFocusGroupScope();
var [TabsProvider, useTabsContext] = createTabsContext(TABS_NAME);
var Tabs$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeTabs,
      value: valueProp,
      onValueChange,
      defaultValue,
      orientation = "horizontal",
      dir,
      activationMode = "automatic",
      ...tabsProps
    } = props;
    const direction = useDirection(dir);
    const [value, setValue] = useControllableState({
      prop: valueProp,
      onChange: onValueChange,
      defaultProp: defaultValue ?? "",
      caller: TABS_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      TabsProvider,
      {
        scope: __scopeTabs,
        baseId: useId(),
        value,
        onValueChange: setValue,
        orientation,
        dir: direction,
        activationMode,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.div,
          {
            dir: direction,
            "data-orientation": orientation,
            ...tabsProps,
            ref: forwardedRef
          }
        )
      }
    );
  }
);
Tabs$1.displayName = TABS_NAME;
var TAB_LIST_NAME = "TabsList";
var TabsList$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeTabs, loop = true, ...listProps } = props;
    const context = useTabsContext(TAB_LIST_NAME, __scopeTabs);
    const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeTabs);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Root,
      {
        asChild: true,
        ...rovingFocusGroupScope,
        orientation: context.orientation,
        dir: context.dir,
        loop,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.div,
          {
            role: "tablist",
            "aria-orientation": context.orientation,
            ...listProps,
            ref: forwardedRef
          }
        )
      }
    );
  }
);
TabsList$1.displayName = TAB_LIST_NAME;
var TRIGGER_NAME = "TabsTrigger";
var TabsTrigger$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeTabs, value, disabled = false, ...triggerProps } = props;
    const context = useTabsContext(TRIGGER_NAME, __scopeTabs);
    const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeTabs);
    const triggerId = makeTriggerId(context.baseId, value);
    const contentId = makeContentId(context.baseId, value);
    const isSelected = value === context.value;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Item,
      {
        asChild: true,
        ...rovingFocusGroupScope,
        focusable: !disabled,
        active: isSelected,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.button,
          {
            type: "button",
            role: "tab",
            "aria-selected": isSelected,
            "aria-controls": contentId,
            "data-state": isSelected ? "active" : "inactive",
            "data-disabled": disabled ? "" : void 0,
            disabled,
            id: triggerId,
            ...triggerProps,
            ref: forwardedRef,
            onMouseDown: composeEventHandlers(props.onMouseDown, (event) => {
              if (!disabled && event.button === 0 && event.ctrlKey === false) {
                context.onValueChange(value);
              } else {
                event.preventDefault();
              }
            }),
            onKeyDown: composeEventHandlers(props.onKeyDown, (event) => {
              if ([" ", "Enter"].includes(event.key)) context.onValueChange(value);
            }),
            onFocus: composeEventHandlers(props.onFocus, () => {
              const isAutomaticActivation = context.activationMode !== "manual";
              if (!isSelected && !disabled && isAutomaticActivation) {
                context.onValueChange(value);
              }
            })
          }
        )
      }
    );
  }
);
TabsTrigger$1.displayName = TRIGGER_NAME;
var CONTENT_NAME = "TabsContent";
var TabsContent$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeTabs, value, forceMount, children, ...contentProps } = props;
    const context = useTabsContext(CONTENT_NAME, __scopeTabs);
    const triggerId = makeTriggerId(context.baseId, value);
    const contentId = makeContentId(context.baseId, value);
    const isSelected = value === context.value;
    const isMountAnimationPreventedRef = reactExports.useRef(isSelected);
    reactExports.useEffect(() => {
      const rAF = requestAnimationFrame(() => isMountAnimationPreventedRef.current = false);
      return () => cancelAnimationFrame(rAF);
    }, []);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Presence, { present: forceMount || isSelected, children: ({ present }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.div,
      {
        "data-state": isSelected ? "active" : "inactive",
        "data-orientation": context.orientation,
        role: "tabpanel",
        "aria-labelledby": triggerId,
        hidden: !present,
        id: contentId,
        tabIndex: 0,
        ...contentProps,
        ref: forwardedRef,
        style: {
          ...props.style,
          animationDuration: isMountAnimationPreventedRef.current ? "0s" : void 0
        },
        children: present && children
      }
    ) });
  }
);
TabsContent$1.displayName = CONTENT_NAME;
function makeTriggerId(baseId, value) {
  return `${baseId}-trigger-${value}`;
}
function makeContentId(baseId, value) {
  return `${baseId}-content-${value}`;
}
var Root2 = Tabs$1;
var List = TabsList$1;
var Trigger = TabsTrigger$1;
var Content = TabsContent$1;
function Tabs({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root2,
    {
      "data-slot": "tabs",
      className: cn("flex flex-col gap-2", className),
      ...props
    }
  );
}
function TabsList({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    List,
    {
      "data-slot": "tabs-list",
      className: cn(
        "bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-[3px]",
        className
      ),
      ...props
    }
  );
}
function TabsTrigger({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Trigger,
    {
      "data-slot": "tabs-trigger",
      className: cn(
        "data-[state=active]:bg-background dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      ),
      ...props
    }
  );
}
function TabsContent({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Content,
    {
      "data-slot": "tabs-content",
      className: cn("flex-1 outline-none", className),
      ...props
    }
  );
}
const PRESET_COLORS = [
  "#ef4444",
  // red
  "#f97316",
  // orange
  "#eab308",
  // yellow
  "#22c55e",
  // green
  "#06b6d4",
  // cyan
  "#3b82f6",
  // blue
  "#a855f7",
  // purple
  "#ec4899"
  // pink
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
  "💡"
];
const DEFAULT_CATEGORY_NAMES = /* @__PURE__ */ new Set([
  "Food",
  "Transport",
  "Shopping",
  "Health",
  "Entertainment"
]);
function CategorySkeletons() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-xl" }, i)) });
}
function EmptyState({ type, onAdd }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center py-16 gap-4 text-center",
      "data-ocid": "categories-empty-state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-muted flex items-center justify-center text-2xl", children: type === "expense" ? /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-7 h-7 text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-7 h-7 text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground", children: [
            "No ",
            type,
            " categories"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
            "Create your first ",
            type,
            " category to organize your finances"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            variant: "outline",
            onClick: onAdd,
            "data-ocid": "empty-state-add-btn",
            className: "gap-1.5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" }),
              "Add category"
            ]
          }
        )
      ]
    }
  );
}
function ColorPicker({ value, onChange }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: PRESET_COLORS.map((color) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      "aria-label": `Select color ${color}`,
      onClick: () => onChange(color),
      className: cn(
        "w-8 h-8 rounded-full transition-smooth border-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        value === color ? "border-foreground scale-110" : "border-transparent"
      ),
      style: { backgroundColor: color }
    },
    color
  )) });
}
function EmojiPicker({ value, onChange }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-10 gap-1", children: FINANCE_EMOJIS.map((emoji) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      "aria-label": `Select ${emoji}`,
      onClick: () => onChange(emoji),
      className: cn(
        "w-8 h-8 rounded-lg text-base flex items-center justify-center transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        value === emoji ? "bg-primary/20 ring-1 ring-primary" : "hover:bg-muted"
      ),
      children: emoji
    },
    emoji
  )) });
}
function TypeToggle({ value, onChange }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex rounded-lg border border-border overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => onChange("expense"),
        className: cn(
          "flex-1 py-1.5 text-sm font-medium transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          value === "expense" ? "bg-destructive/15 text-destructive" : "text-muted-foreground hover:text-foreground"
        ),
        children: "Expense"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => onChange("income"),
        className: cn(
          "flex-1 py-1.5 text-sm font-medium transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          value === "income" ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"
        ),
        children: "Income"
      }
    )
  ] });
}
function CategoryRow({
  category,
  usageCount,
  isDefault,
  onEdit,
  onDelete
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "group relative flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-card",
        "transition-smooth hover:bg-muted/40"
      ),
      "data-ocid": "category-row",
      children: [
        !isDefault && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "absolute inset-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            "aria-label": `Edit ${category.name} category`,
            onClick: () => onEdit(category)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-3 h-3 rounded-full flex-shrink-0 relative pointer-events-none",
            style: { backgroundColor: category.color || "#94a3b8" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xl w-8 flex-shrink-0 text-center leading-none relative pointer-events-none", children: category.icon || "📦" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 relative pointer-events-none", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground truncate", children: category.name }),
            isDefault && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "secondary",
                className: "text-[10px] px-1.5 py-0 h-4 shrink-0",
                children: "default"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
            usageCount,
            " ",
            usageCount === 1 ? "transaction" : "transactions"
          ] })
        ] }),
        !isDefault && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "aria-label": `Delete ${category.name}`,
            "data-ocid": "category-delete-btn",
            onClick: () => onDelete(category),
            className: "relative z-10 opacity-0 group-hover:opacity-100 transition-smooth p-1.5 rounded-lg hover:bg-destructive/10 hover:text-destructive text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            children: "×"
          }
        )
      ]
    }
  );
}
function CategoryDialog({
  open,
  onClose,
  editCategory,
  defaultType = "expense"
}) {
  const [form, setForm] = reactExports.useState(() => ({
    name: (editCategory == null ? void 0 : editCategory.name) ?? "",
    categoryType: (editCategory == null ? void 0 : editCategory.categoryType) ?? defaultType,
    color: (editCategory == null ? void 0 : editCategory.color) ?? PRESET_COLORS[0],
    icon: (editCategory == null ? void 0 : editCategory.icon) ?? "🍔"
  }));
  const createMutation = useCreateCategory();
  const updateMutation = useUpdateCategory();
  const isEdit = !!editCategory;
  const isPending = createMutation.isPending || updateMutation.isPending;
  const resetForm = (cat, type) => {
    setForm({
      name: "",
      categoryType: type ?? "expense",
      color: PRESET_COLORS[0],
      icon: "🍔"
    });
  };
  const handleOpenChange = (o) => {
    if (!o) onClose();
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      ue.error("Category name is required");
      return;
    }
    try {
      if (isEdit && editCategory) {
        const args = {
          id: editCategory.id,
          name: form.name.trim(),
          categoryType: form.categoryType,
          color: form.color,
          icon: form.icon
        };
        await updateMutation.mutateAsync(args);
        ue.success("Category updated");
      } else {
        const args = {
          name: form.name.trim(),
          categoryType: form.categoryType,
          color: form.color,
          icon: form.icon
        };
        await createMutation.mutateAsync(args);
        ue.success("Category created");
        resetForm(null, defaultType);
      }
      onClose();
    } catch {
      ue.error(
        isEdit ? "Failed to update category" : "Failed to create category"
      );
    }
  };
  reactExports.useEffect(() => {
    setForm({
      name: (editCategory == null ? void 0 : editCategory.name) ?? "",
      categoryType: (editCategory == null ? void 0 : editCategory.categoryType) ?? defaultType,
      color: (editCategory == null ? void 0 : editCategory.color) ?? PRESET_COLORS[0],
      icon: (editCategory == null ? void 0 : editCategory.icon) ?? "🍔"
    });
  }, [editCategory, defaultType]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: handleOpenChange, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-sm", "data-ocid": "category-dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: isEdit ? "Edit category" : "New category" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5 pt-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Label,
          {
            htmlFor: "cat-name",
            className: "text-xs uppercase tracking-wide text-muted-foreground",
            children: "Name"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "cat-name",
            placeholder: "e.g. Groceries",
            value: form.name,
            onChange: (e) => setForm((f) => ({ ...f, name: e.target.value })),
            "data-ocid": "category-name-input",
            autoFocus: true,
            maxLength: 40
          }
        )
      ] }),
      !isEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs uppercase tracking-wide text-muted-foreground", children: "Type" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          TypeToggle,
          {
            value: form.categoryType,
            onChange: (t) => setForm((f) => ({ ...f, categoryType: t }))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs uppercase tracking-wide text-muted-foreground", children: "Color" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ColorPicker,
          {
            value: form.color,
            onChange: (c) => setForm((f) => ({ ...f, color: c }))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs uppercase tracking-wide text-muted-foreground", children: "Icon" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmojiPicker,
          {
            value: form.icon,
            onChange: (emoji) => setForm((f) => ({ ...f, icon: emoji }))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "ghost",
            onClick: onClose,
            disabled: isPending,
            "data-ocid": "category-dialog-cancel",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: isPending || !form.name.trim(),
            "data-ocid": "category-dialog-save",
            children: isPending ? "Saving…" : isEdit ? "Save changes" : "Create"
          }
        )
      ] })
    ] })
  ] }) });
}
function DeleteDialog({
  category,
  usageCount,
  onClose,
  onConfirm,
  isPending
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialog, { open: !!category, onOpenChange: (o) => !o && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "category-delete-dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogTitle, { children: [
        'Delete "',
        category == null ? void 0 : category.name,
        '"?'
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: usageCount > 0 ? `This category is used in ${usageCount} ${usageCount === 1 ? "transaction" : "transactions"}. Deleting it will remove the category reference from those transactions.` : "This category has no transactions and can be safely deleted." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        AlertDialogCancel,
        {
          onClick: onClose,
          "data-ocid": "category-delete-cancel",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        AlertDialogAction,
        {
          onClick: () => category && onConfirm(category.id),
          disabled: isPending,
          className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
          "data-ocid": "category-delete-confirm",
          children: isPending ? "Deleting…" : "Delete"
        }
      )
    ] })
  ] }) });
}
function CategoryList({
  categories,
  usageMap,
  type,
  onEdit,
  onDelete,
  onAdd
}) {
  const filtered = categories.filter((c) => c.categoryType === type);
  if (filtered.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { type, onAdd });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": `category-list-${type}`, children: filtered.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    CategoryRow,
    {
      category: cat,
      usageCount: usageMap.get(String(cat.id)) ?? 0,
      isDefault: DEFAULT_CATEGORY_NAMES.has(cat.name),
      onEdit,
      onDelete
    },
    String(cat.id)
  )) });
}
function CategoriesPage() {
  const [activeTab, setActiveTab] = reactExports.useState("expense");
  const [createOpen, setCreateOpen] = reactExports.useState(false);
  const [editCategory, setEditCategory] = reactExports.useState(null);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const { data: categories = [], isLoading: catsLoading } = useCategories();
  const { data: transactions = [], isLoading: txLoading } = useTransactions(null);
  const deleteMutation = useDeleteCategory();
  const usageMap = reactExports.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    for (const tx of transactions) {
      const key = String(tx.categoryId);
      map.set(key, (map.get(key) ?? 0) + 1);
    }
    return map;
  }, [transactions]);
  const deleteUsageCount = deleteTarget ? usageMap.get(String(deleteTarget.id)) ?? 0 : 0;
  const handleDelete = async (id) => {
    try {
      await deleteMutation.mutateAsync(id);
      ue.success("Category deleted");
      setDeleteTarget(null);
    } catch {
      ue.error("Failed to delete category");
    }
  };
  const handleAddClick = () => {
    setCreateOpen(true);
  };
  const isLoading = catsLoading || txLoading;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 pt-6 pb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-semibold text-foreground tracking-tight", children: "Categories" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
          categories.length,
          " total"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          onClick: handleAddClick,
          className: "gap-1.5",
          "data-ocid": "categories-add-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
            "Add"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Tabs,
      {
        value: activeTab,
        onValueChange: (v) => setActiveTab(v),
        className: "flex flex-col flex-1 px-5",
        "data-ocid": "categories-tabs",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "w-full mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              TabsTrigger,
              {
                value: "expense",
                className: "flex-1",
                "data-ocid": "tab-expense",
                children: "Expense"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "income", className: "flex-1", "data-ocid": "tab-income", children: "Income" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            TabsContent,
            {
              value: "expense",
              className: "mt-0 flex-1 overflow-y-auto pb-6",
              children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(CategorySkeletons, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                CategoryList,
                {
                  categories,
                  usageMap,
                  type: "expense",
                  onEdit: (cat) => setEditCategory(cat),
                  onDelete: (cat) => setDeleteTarget(cat),
                  onAdd: handleAddClick
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            TabsContent,
            {
              value: "income",
              className: "mt-0 flex-1 overflow-y-auto pb-6",
              children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(CategorySkeletons, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                CategoryList,
                {
                  categories,
                  usageMap,
                  type: "income",
                  onEdit: (cat) => setEditCategory(cat),
                  onDelete: (cat) => setDeleteTarget(cat),
                  onAdd: handleAddClick
                }
              )
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      CategoryDialog,
      {
        open: createOpen,
        onClose: () => setCreateOpen(false),
        defaultType: activeTab
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      CategoryDialog,
      {
        open: !!editCategory,
        onClose: () => setEditCategory(null),
        editCategory
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      DeleteDialog,
      {
        category: deleteTarget,
        usageCount: deleteUsageCount,
        onClose: () => setDeleteTarget(null),
        onConfirm: handleDelete,
        isPending: deleteMutation.isPending
      }
    )
  ] });
}
export {
  CategoriesPage as default
};
