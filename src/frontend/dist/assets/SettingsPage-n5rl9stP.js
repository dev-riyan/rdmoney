import { r as reactExports, j as jsxRuntimeExports, c as cn, l as usePreferences, b as useStore, B as useTheme, S as Skeleton } from "./index-FC8DzDuK.js";
import { u as usePrevious, e as useSize, S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D0k0dIj4.js";
import { S as Separator } from "./separator-BSoYK1Ih.js";
import { b as useControllableState, P as Primitive, c as composeEventHandlers, a as createContextScope } from "./index-BpZlBhzh.js";
import { u as useComposedRefs } from "./index-CfgA0UZI.js";
import { u as ue } from "./index-D7BOSH5k.js";
import { a as useUpdatePreferences } from "./mutations-CXRxdmzU.js";
import "./index-DVi_BFFV.js";
import "./createLucideIcon-BCopO4hW.js";
var SWITCH_NAME = "Switch";
var [createSwitchContext] = createContextScope(SWITCH_NAME);
var [SwitchProvider, useSwitchContext] = createSwitchContext(SWITCH_NAME);
var Switch$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeSwitch,
      name,
      checked: checkedProp,
      defaultChecked,
      required,
      disabled,
      value = "on",
      onCheckedChange,
      form,
      ...switchProps
    } = props;
    const [button, setButton] = reactExports.useState(null);
    const composedRefs = useComposedRefs(forwardedRef, (node) => setButton(node));
    const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
    const isFormControl = button ? form || !!button.closest("form") : true;
    const [checked, setChecked] = useControllableState({
      prop: checkedProp,
      defaultProp: defaultChecked ?? false,
      onChange: onCheckedChange,
      caller: SWITCH_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(SwitchProvider, { scope: __scopeSwitch, checked, disabled, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Primitive.button,
        {
          type: "button",
          role: "switch",
          "aria-checked": checked,
          "aria-required": required,
          "data-state": getState(checked),
          "data-disabled": disabled ? "" : void 0,
          disabled,
          value,
          ...switchProps,
          ref: composedRefs,
          onClick: composeEventHandlers(props.onClick, (event) => {
            setChecked((prevChecked) => !prevChecked);
            if (isFormControl) {
              hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
              if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
            }
          })
        }
      ),
      isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
        SwitchBubbleInput,
        {
          control: button,
          bubbles: !hasConsumerStoppedPropagationRef.current,
          name,
          value,
          checked,
          required,
          disabled,
          form,
          style: { transform: "translateX(-100%)" }
        }
      )
    ] });
  }
);
Switch$1.displayName = SWITCH_NAME;
var THUMB_NAME = "SwitchThumb";
var SwitchThumb = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeSwitch, ...thumbProps } = props;
    const context = useSwitchContext(THUMB_NAME, __scopeSwitch);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.span,
      {
        "data-state": getState(context.checked),
        "data-disabled": context.disabled ? "" : void 0,
        ...thumbProps,
        ref: forwardedRef
      }
    );
  }
);
SwitchThumb.displayName = THUMB_NAME;
var BUBBLE_INPUT_NAME = "SwitchBubbleInput";
var SwitchBubbleInput = reactExports.forwardRef(
  ({
    __scopeSwitch,
    control,
    checked,
    bubbles = true,
    ...props
  }, forwardedRef) => {
    const ref = reactExports.useRef(null);
    const composedRefs = useComposedRefs(ref, forwardedRef);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = ref.current;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        setChecked.call(input, checked);
        input.dispatchEvent(event);
      }
    }, [prevChecked, checked, bubbles]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "checkbox",
        "aria-hidden": true,
        defaultChecked: checked,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0
        }
      }
    );
  }
);
SwitchBubbleInput.displayName = BUBBLE_INPUT_NAME;
function getState(checked) {
  return checked ? "checked" : "unchecked";
}
var Root = Switch$1;
var Thumb = SwitchThumb;
function Switch({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "switch",
      className: cn(
        "peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Thumb,
        {
          "data-slot": "switch-thumb",
          className: cn(
            "bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0"
          )
        }
      )
    }
  );
}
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
  { symbol: "C$", label: "C$ — Canadian Dollar" }
];
const ACCENT_COLORS = [
  { hue: "142", label: "Emerald", bg: "oklch(0.6 0.2 142)" },
  { hue: "262", label: "Violet", bg: "oklch(0.6 0.22 262)" },
  { hue: "200", label: "Sky", bg: "oklch(0.62 0.18 200)" },
  { hue: "25", label: "Amber", bg: "oklch(0.68 0.2 60)" },
  { hue: "340", label: "Rose", bg: "oklch(0.62 0.22 340)" }
];
function SettingRow({
  label,
  description,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4 py-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: label }),
      description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: description })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0", children })
  ] });
}
function SettingsPage() {
  const { data: prefs, isLoading } = usePreferences();
  const updatePrefs = useUpdatePreferences();
  const { darkMode, accentColor, currencySymbol } = useStore();
  useTheme();
  async function save(patch) {
    if (!prefs) return;
    try {
      await updatePrefs.mutateAsync({
        darkMode: patch.darkMode ?? prefs.darkMode,
        accentColor: patch.accentColor ?? prefs.accentColor,
        currencySymbol: patch.currencySymbol ?? prefs.currencySymbol,
        onboardingComplete: patch.onboardingComplete ?? prefs.onboardingComplete
      });
    } catch {
      ue.error("Failed to save settings");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pt-6 pb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-semibold text-foreground tracking-tight", children: "Settings" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Customize your experience" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto px-5 pb-8 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "section",
        {
          className: "rounded-2xl border border-border bg-card px-4",
          "data-ocid": "settings-appearance",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "pt-4 pb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: "Appearance" }),
            isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 py-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded-lg" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded-lg" })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SettingRow,
                {
                  label: "Dark Mode",
                  description: "Switch between light and dark theme",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Switch,
                    {
                      "data-ocid": "settings-dark-mode-toggle",
                      checked: darkMode,
                      onCheckedChange: (checked) => save({ darkMode: checked })
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SettingRow,
                {
                  label: "Accent Color",
                  description: "Choose your primary theme color",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "flex items-center gap-2",
                      "data-ocid": "settings-accent-picker",
                      children: ACCENT_COLORS.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          "aria-label": `${c.label} accent`,
                          onClick: () => save({ accentColor: c.hue }),
                          className: cn(
                            "w-7 h-7 rounded-full transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            accentColor === c.hue ? "ring-2 ring-offset-2 ring-offset-card scale-110" : "opacity-70 hover:opacity-100"
                          ),
                          style: {
                            backgroundColor: c.bg,
                            ["--tw-ring-color"]: c.bg
                          }
                        },
                        c.hue
                      ))
                    }
                  )
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "section",
        {
          className: "rounded-2xl border border-border bg-card px-4",
          "data-ocid": "settings-regional",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "pt-4 pb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: "Regional" }),
            isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded-lg" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              SettingRow,
              {
                label: "Currency Symbol",
                description: "Used throughout the app for display",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Select,
                  {
                    value: currencySymbol,
                    onValueChange: (val) => save({ currencySymbol: val }),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        SelectTrigger,
                        {
                          className: "w-44",
                          "data-ocid": "settings-currency-select",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: CURRENCIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c.symbol, children: c.label }, c.symbol)) })
                    ]
                  }
                )
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "section",
        {
          className: "rounded-2xl border border-border bg-card px-4",
          "data-ocid": "settings-about",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "pt-4 pb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: "About" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-4 space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground font-medium", children: "RDMoney Pro" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Privacy-first expense tracker. All data stored locally on your device. No bank linking, no cloud sync." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Version 1.0.0" })
            ] })
          ]
        }
      )
    ] })
  ] });
}
export {
  SettingsPage as default
};
