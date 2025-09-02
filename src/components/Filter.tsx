// components/Filter.tsx
import { useForm } from "react-hook-form";
import type { TransactionFilter } from "../types/transactionFilter";

type Props = {
  onApply: (filters: TransactionFilter) => void;
  onClear?: () => void;
};

export default function Filter({ onApply, onClear }: Props) {
  const { register, handleSubmit, reset } = useForm<TransactionFilter>();

  const inputBase =
    "h-8 w-full px-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 border rounded-md";
  const labelBase = "mb-1 text-sm font-medium text-gray-700";

  const submit = (data: TransactionFilter) => onApply(data);
  const clear = () => {
    reset();
    onClear?.();
  };

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="w-full max-w-6xl rounded-xl bg-white p-6 space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          Transaction Filters
        </h2>
      </div>

      {/* All filters in one auto-fit grid (no blank gaps) */}
      <div className="grid [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))] gap-4">
        {/* Dates */}
        <div className="flex flex-col">
          <label className={labelBase}>From Date</label>
          <input type="date" {...register("fromDate")} className={inputBase} />
        </div>
        <div className="flex flex-col">
          <label className={labelBase}>To Date</label>
          <input
            type="date"
            {...register("toDate")}
            className={inputBase + " bg-gray-50"}
          />
        </div>
        <div className="flex flex-col">
          <label className={labelBase}>Client Request Unique Id</label>
          <input
            type="text"
            {...register("clientRequestUniqueId")}
            className={inputBase + " bg-gray-50"}
          />
        </div>

        {/* Accounts & Currency */}
        <div className="flex flex-col">
          <label className={labelBase}>Credit Bank Account Number</label>
          <input
            type="number"
            {...register("creditBankAccountNumber", { valueAsNumber: true })}
            className={inputBase}
          />
        </div>
        <div className="flex flex-col">
          <label className={labelBase}>Debit Bank Account Number</label>
          <input
            type="number"
            {...register("debitBankAccountNumber", { valueAsNumber: true })}
            className={inputBase}
          />
        </div>
        <div className="flex flex-col">
          <label className={labelBase}>Currency</label>
          <input
            type="text"
            placeholder="NPR"
            {...register("currency")}
            className={inputBase + " bg-gray-50"}
          />
        </div>

        {/* Amounts & Status */}
        <div className="flex flex-col">
          <label className={labelBase}>Transaction Amount</label>
          <input
            type="number"
            step="0.01"
            {...register("transactionAmount", { valueAsNumber: true })}
            className={inputBase}
          />
        </div>
        <div className="flex flex-col">
          <label className={labelBase}>Fee Amount</label>
          <input
            type="number"
            step="0.01"
            {...register("feeAmount", { valueAsNumber: true })}
            className={inputBase}
          />
        </div>
        <div className="flex flex-col">
          <label className={labelBase}>Payment Status</label>
          <select {...register("paymentStatus")} className={inputBase}>
            <option value="">-- Select --</option>
            <option value="PENDING">PENDING</option>
            <option value="SUCCESS">SUCCESS</option>
            <option value="FAILED">FAILED</option>
          </select>
        </div>

        {/* Payer & Instrument */}
        <div className="flex flex-col">
          <label className={labelBase}>Payer Mobile Number</label>
          <input
            type="text"
            {...register("payerMobileNumber")}
            className={inputBase + " bg-gray-50"}
          />
        </div>
        <div className="flex flex-col">
          <label className={labelBase}>Payment Instrument Type</label>
          <input
            type="text"
            {...register("paymentInstrumentType")}
            className={inputBase + " bg-gray-50"}
          />
        </div>

        {/* Bank IDs */}
        <div className="flex flex-col">
          <label className={labelBase}>Creditor Bank Id</label>
          <input
            type="number"
            {...register("creditorBankId", { valueAsNumber: true })}
            className={inputBase}
          />
        </div>
        <div className="flex flex-col">
          <label className={labelBase}>Debtor Bank Id</label>
          <input
            type="number"
            {...register("debtorBankId", { valueAsNumber: true })}
            className={inputBase}
          />
        </div>

        {/* Member & Category */}
        <div className="flex flex-col">
          <label className={labelBase}>Member Name</label>
          <input
            type="text"
            {...register("memberName")}
            className={inputBase + " bg-gray-50"}
          />
        </div>
        <div className="flex flex-col">
          <label className={labelBase}>Member Code</label>
          <input
            type="text"
            {...register("memberCode")}
            className={inputBase + " bg-gray-50"}
          />
        </div>
        <div className="flex flex-col">
          <label className={labelBase}>Category Name</label>
          <input
            type="text"
            {...register("categoryName")}
            className={inputBase + " bg-gray-50"}
          />
        </div>
        <div className="flex flex-col">
          <label className={labelBase}>Category Code</label>
          <input
            type="text"
            {...register("categoryCode")}
            className={inputBase + " bg-gray-50"}
          />
        </div>
      </div>

      {/* Footer buttons (bottom) */}
      <div className="flex items-center justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={clear}
          className="h-10 rounded-md border px-4 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Clear
        </button>
        <button
          type="submit"
          className="h-10 rounded-md bg-blue-600 px-5 text-sm font-medium text-white hover:bg-blue-700"
        >
          Apply Filters
        </button>
      </div>
    </form>
  );
}
