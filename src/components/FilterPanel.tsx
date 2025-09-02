import { useMemo, useState } from "react";
import type { TransactionFilter } from "../types/transactionFilter";

type Props = {
  initial?: TransactionFilter;
  onApply: (filters: TransactionFilter) => void;
  onClear: () => void;
};

export default function FilterPanel({ initial, onApply, onClear }: Props) {
  const [form, setForm] = useState<TransactionFilter>({
    fromTransactionDate: "",
    toTransactionDate: "",
    paymentStatus: "",
    memberCode: "",
    q: "",
    minAmount: undefined,
    maxAmount: undefined,
    ...initial,
  });

  const setField = <K extends keyof TransactionFilter>(
    k: K,
    v: TransactionFilter[K]
  ) => setForm((f) => ({ ...f, [k]: v }));

  const error = useMemo(() => {
    if (
      form.minAmount != null &&
      form.maxAmount != null &&
      form.minAmount > form.maxAmount
    )
      return "Min amount cannot exceed max amount.";
    if (
      form.fromTransactionDate &&
      form.toTransactionDate &&
      new Date(form.fromTransactionDate) > new Date(form.toTransactionDate)
    )
      return "From date cannot be after To date.";
    return "";
  }, [form]);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!error) onApply(form);
      }}
      className="mt-4 rounded-xl border bg-white p-4 shadow-sm"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            From date
          </label>
          <input
            type="date"
            value={form.fromTransactionDate ?? ""}
            onChange={(e) => setField("fromTransactionDate", e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            To date
          </label>
          <input
            type="date"
            value={form.toTransactionDate ?? ""}
            onChange={(e) => setField("toTransactionDate", e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Status
          </label>
          <select
            value={form.paymentStatus ?? ""}
            onChange={(e) => setField("paymentStatus", e.target.value as any)}
            className="mt-1 w-full rounded border px-3 py-2"
          >
            <option value="">Any</option>
            <option value="SUCCESS">Success</option>
            <option value="PENDING">Pending</option>
            <option value="FAILED">Failed</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Member code
          </label>
          <input
            value={form.memberCode ?? ""}
            onChange={(e) => setField("memberCode", e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2"
            placeholder="e.g. MEM001"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Min amount
          </label>
          <input
            type="number"
            value={form.minAmount ?? ""}
            onChange={(e) =>
              setField(
                "minAmount",
                e.target.value ? Number(e.target.value) : undefined
              )
            }
            className="mt-1 w-full rounded border px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Max amount
          </label>
          <input
            type="number"
            value={form.maxAmount ?? ""}
            onChange={(e) =>
              setField(
                "maxAmount",
                e.target.value ? Number(e.target.value) : undefined
              )
            }
            className="mt-1 w-full rounded border px-3 py-2"
          />
        </div>
        <div className="md:col-span-2 lg:col-span-2">
          <label className="block text-sm font-medium text-gray-700">
            Search
          </label>
          <input
            value={form.q ?? ""}
            onChange={(e) => setField("q", e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2"
            placeholder="ID / remarks / member / phone…"
          />
        </div>
      </div>

      {!!error && <p className="mt-2 text-sm text-red-600">{error}</p>}

      <div className="mt-4 flex gap-3">
        <button
          type="submit"
          disabled={!!error}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-60"
        >
          Apply
        </button>
        <button
          type="button"
          onClick={() => {
            setForm({
              fromTransactionDate: "",
              toTransactionDate: "",
              paymentStatus: "",
              memberCode: "",
              q: "",
              minAmount: undefined,
              maxAmount: undefined,
            });
            onClear();
          }}
          className="rounded-lg border px-4 py-2 hover:bg-gray-50"
        >
          Clear
        </button>
      </div>
    </form>
  );
}
