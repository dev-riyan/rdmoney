import { j as jsxRuntimeExports, c as cn, d as useWallets, h as useCategories, b as useStore, t as todayISO, p as dateToTimestamp } from "./index-FC8DzDuK.js";
import { B as Button } from "./button-BDk4J-T8.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-j2KAsR09.js";
import { L as Label, I as Input } from "./label-B5Ky7Mrw.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D0k0dIj4.js";
import { u as useForm } from "./index.esm-8uEvqNxL.js";
import { u as ue } from "./index-D7BOSH5k.js";
import { e as useCreateTransaction, f as useUpdateTransaction } from "./mutations-CXRxdmzU.js";
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
function TransactionForm({
  open,
  onOpenChange,
  defaultWalletId,
  editTransaction
}) {
  const { data: wallets = [] } = useWallets();
  const { data: categories = [] } = useCategories();
  const createTx = useCreateTransaction();
  const updateTx = useUpdateTransaction();
  const { currencySymbol } = useStore();
  const isEditing = !!editTransaction;
  const defaultType = editTransaction ? editTransaction.transactionType : "expense";
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      amount: editTransaction ? (Number(editTransaction.amount) / 100).toFixed(2) : "",
      type: defaultType,
      categoryId: editTransaction ? String(editTransaction.categoryId) : "",
      walletId: editTransaction ? String(editTransaction.walletId) : defaultWalletId ? String(defaultWalletId) : "",
      date: editTransaction ? new Date(Number(editTransaction.date / 1000000n)).toISOString().slice(0, 10) : todayISO(),
      note: (editTransaction == null ? void 0 : editTransaction.note) ?? ""
    }
  });
  const selectedType = watch("type");
  const filteredCategories = categories.filter(
    (c) => c.categoryType === selectedType || c.categoryType === "both"
  );
  async function onSubmit(values) {
    if (!values.categoryId) return;
    const amountCents = BigInt(
      Math.round(Number.parseFloat(values.amount) * 100)
    );
    const timestamp = dateToTimestamp(new Date(values.date));
    try {
      if (isEditing && editTransaction) {
        const args = {
          id: editTransaction.id,
          categoryId: BigInt(values.categoryId),
          walletId: BigInt(values.walletId),
          transactionType: values.type,
          amount: amountCents,
          date: timestamp,
          note: values.note || void 0
        };
        await updateTx.mutateAsync(args);
        ue.success("Transaction updated");
      } else {
        const args = {
          categoryId: BigInt(values.categoryId),
          walletId: BigInt(values.walletId),
          transactionType: values.type,
          amount: amountCents,
          date: timestamp,
          note: values.note || void 0
        };
        await createTx.mutateAsync(args);
        ue.success("Transaction saved");
      }
      reset();
      onOpenChange(false);
    } catch {
      ue.error("Failed to save transaction");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "sm:max-w-md bg-card border-border",
      "data-ocid": "transaction-form-modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: isEditing ? "Edit Transaction" : "Add Transaction" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit(onSubmit), className: "space-y-4 mt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { className: "flex rounded-lg overflow-hidden border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { className: "sr-only", children: "Transaction type" }),
            ["expense", "income"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": `type-toggle-${t}`,
                onClick: () => setValue("type", t),
                className: cn(
                  "flex-1 py-2 text-sm font-medium transition-colors duration-150",
                  selectedType === t ? t === "expense" ? "bg-rose-500/20 text-rose-400 border-rose-500/40" : "bg-emerald-500/20 text-emerald-400 border-emerald-500/40" : "text-muted-foreground hover:text-foreground hover:bg-muted"
                ),
                children: t === "expense" ? "− Expense" : "+ Income"
              },
              t
            ))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "amount", children: [
              "Amount (",
              currencySymbol,
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "amount",
                type: "number",
                step: "0.01",
                min: "0.01",
                placeholder: "0.00",
                "data-ocid": "tx-amount-input",
                className: "font-mono tabular-nums text-lg",
                ...register("amount", {
                  required: "Amount is required",
                  min: { value: 0.01, message: "Must be greater than 0" }
                })
              }
            ),
            errors.amount && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.amount.message })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Category" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "hidden",
                ...register("categoryId", { required: "Category is required" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: watch("categoryId"),
                onValueChange: (v) => setValue("categoryId", v, { shouldValidate: true }),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "tx-category-select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select category" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                    filteredCategories.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "__none__", disabled: true, children: "No categories yet" }),
                    filteredCategories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: String(cat.id), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                      cat.icon && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: cat.icon }),
                      cat.name
                    ] }) }, String(cat.id)))
                  ] })
                ]
              }
            ),
            errors.categoryId && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.categoryId.message })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Wallet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: watch("walletId"),
                onValueChange: (v) => setValue("walletId", v),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "tx-wallet-select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select wallet" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: wallets.map((w) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: String(w.id), children: w.name }, String(w.id))) })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "date", children: "Date" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "date",
                type: "date",
                "data-ocid": "tx-date-input",
                ...register("date", { required: "Date is required" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "note", children: "Note (optional)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "note",
                placeholder: "Add a note...",
                rows: 2,
                "data-ocid": "tx-note-input",
                className: "resize-none",
                ...register("note")
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                className: "flex-1",
                onClick: () => {
                  reset();
                  onOpenChange(false);
                },
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                className: "flex-1",
                disabled: isSubmitting,
                "data-ocid": "tx-submit-btn",
                children: isSubmitting ? "Saving…" : isEditing ? "Update" : "Save"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
export {
  TransactionForm as T
};
