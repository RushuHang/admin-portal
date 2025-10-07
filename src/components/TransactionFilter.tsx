import { useEffect } from "react";
import { useForm } from "react-hook-form";
import type { FilterTransaction } from "../types/FilterTransaction";
import Button from "./Button";


type Props = {
  onApply: (filters: FilterTransaction) => void;
  onClear?: () => void;
  onClose?: () => void;
  selectedSessionId?: string | null;
  selectedFromDate?: string | null;
  selectedToDate?: string | null;
};

export default function TransactionFilter({ onApply, onClear, onClose, selectedSessionId, selectedFromDate, selectedToDate, }: Props) {
  const { register, handleSubmit, reset, setValue, watch } = useForm<FilterTransaction>();

  const inputBase =
    "h-8 w-full px-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 border rounded-md";
  const labelBase = "mb-1 text-sm font-medium text-gray-700";

  const dateRangeValue = watch("dateRange");
  const sessionIdValue = watch("sessionId");
  const fromDateValue = watch("fromDate");
  const toDateValue = watch("toDate");

  useEffect(() => {
    if (selectedSessionId) {
      setValue("sessionId", Number(selectedSessionId));
    } else {
      reset({ sessionId: undefined });
    }
  }, [selectedSessionId, setValue, reset]);

  useEffect(() => {
    if (selectedFromDate) {
      setValue("fromDate", selectedFromDate);
    }
    if (selectedToDate) {
      setValue("toDate", selectedToDate);
    }
  }, [selectedFromDate, selectedToDate, setValue]);

  const submit = (data: FilterTransaction) => {
    // Parse numeric fields and clean up the data similar to bank filters
    const parsed: FilterTransaction = {
      ...data,
      transactionId: data.transactionId ? Number(data.transactionId) : undefined,
      debtorBankCode: data.debtorBankCode ? Number(data.debtorBankCode) : undefined,
      creditorBankCode: data.creditorBankCode ? Number(data.creditorBankCode) : undefined,
      transactionAmount: data.transactionAmount ? Number(data.transactionAmount) : undefined,
      feeAmount: data.feeAmount ? Number(data.feeAmount) : undefined,
      sessionId: data.sessionId ? Number(data.sessionId) : undefined,
    };
    onApply(parsed);
    if (onClose) onClose();
  };

  const clear = () => {
    // reset();
    reset({
      dateRange: "today",
      fromDate: "",
      toDate: "",
    });
    onClear?.();
  };

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="w-full max-w-7xl rounded-xl bg-white p-6 space-y-6 mt-2"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Transaction Filters</h2>
      </div>

      <div className="grid [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))] gap-4">
        {/* Date Range */}
        <div className="flex flex-col">
          <label className={labelBase}>Date Range</label>
          <select {...register("dateRange")} className={inputBase}>
            <option value="today">Today</option>
            <option value="custom">Custom</option>
          </select>
        </div>

        {dateRangeValue === "today" && (
          <div className="flex flex-col">
            <label className={labelBase}>Date</label>
            <input
              type="date"
              className={
                inputBase +
                " border-blue-500 bg-blue-50 font-semibold text-blue-700"
              }
              value={new Date().toISOString().split("T")[0]}
              readOnly
            />
          </div>
        )}

        {dateRangeValue === "custom" && (
          <>
            <div className="flex flex-col">
              <label className={labelBase}>From Date</label>
              <input
                type="date"
                {...register("fromDate")}
                className={
                  inputBase +
                  (fromDateValue
                    ? " border-blue-500 bg-blue-50 font-semibold text-blue-700"
                    : "")
                }
                required={dateRangeValue === "custom"}
                readOnly={!!selectedFromDate}
              />
            </div>
            <div className="flex flex-col">
              <label className={labelBase}>To Date</label>
              <input
                type="date"
                {...register("toDate")}
                className={
                  inputBase +
                  (toDateValue
                    ? " border-blue-500 bg-blue-50 font-semibold text-blue-700"
                    : "")
                }
                required={dateRangeValue === "custom"}
                readOnly={!!selectedToDate}
              />
            </div>
          </>
        )}

        <div className="flex flex-col">
          <label className={labelBase}>Client</label>
          <select {...register("client")} className={inputBase}>
            <option value="today">City Express</option>
            <option value="custom">IME</option>
            <option value="custom">Remit</option>
          </select>
        </div>

        {/* Transaction Details */}
        <div className="flex flex-col">
          <label className={labelBase}>Client Request Unique ID</label>
          <input
            type="text"
            {...register("clientRequestUniqueId")}
            className={inputBase}
          />
        </div>

        <div className="flex flex-col">
          <label className={labelBase}>Category Code</label>
          <input
            type="text"
            {...register("categoryCode")}
            className={inputBase}
          />
        </div>

        {/* Currency & Status */}
        <div className="flex flex-col">
          <label className={labelBase}>Currency</label>
          <input
            type="text"
            placeholder="NPR"
            {...register("currency")}
            className={inputBase}
          />
        </div>
        {/* Amount Fields */}
        <div className="flex flex-col">
          <label className={labelBase}>Transaction Amount</label>
          <input
            type="number"
            step="0.01"
            {...register("transactionAmount")}
            className={inputBase}
          />
        </div>

        <div className="flex flex-col">
          <label className={labelBase}>Payment Status</label>
          <select {...register("paymentStatus")} className={inputBase}>
            <option value="">-- Select --</option>
            <option value="SUCCESS">ALL</option>
            <option value="SUCCESS">SUCCESS</option>
            <option value="PENDING">PENDING</option>
            <option value="FAILED">FAILED</option>
            <option value="SUCCESS">REVERSED</option>
          </select>
        </div>

        <div className="flex flex-col">
          <label className={labelBase}>Session Id</label>
          <input
            type="number"
            {...register("sessionId")}
            className={
              inputBase +
              (sessionIdValue
                ? " border-blue-500 bg-blue-50 font-semibold text-blue-700"
                : "")
            }
            readOnly={!!selectedSessionId}
          />
        </div>

        {/* Bank Information */}
        <div className="flex flex-col">
          <label className={labelBase}>Debtor Bank Name</label>
          <input
            type="text"
            {...register("debtorBankName")}
            className={inputBase}
          />
        </div>
        <div className="flex flex-col">
          <label className={labelBase}>Debtor Bank Code</label>
          <input
            type="text"
            {...register("debtorBankCode")}
            className={inputBase}
          />
        </div>
        <div className="flex flex-col">
          <label className={labelBase}>Debit Bank Account Number</label>
          <input
            type="text"
            {...register("debitBankAccountNumber")}
            className={inputBase}
          />
        </div>
        <div className="flex flex-col">
          <label className={labelBase}>Creditor Bank Name</label>
          <input
            type="text"
            {...register("creditorBankName")}
            className={inputBase}
          />
        </div>
        <div className="flex flex-col">
          <label className={labelBase}>Creditor Bank Code</label>
          <input
            type="text"
            {...register("creditorBankCode")}
            className={inputBase}
          />
        </div>
        <div className="flex flex-col">
          <label className={labelBase}>Credit Bank Account Number</label>
          <input
            type="text"
            {...register("creditBankAccountNumber")}
            className={inputBase}
          />
        </div>

        <div className="flex flex-col">
          <label className={labelBase}>Member Code</label>
          <input
            type="text"
            {...register("memberCode")}
            className={inputBase}
          />
        </div>

        {/* Payment Information */}
        <div className="flex flex-col">
          <label className={labelBase}>Payment Processor</label>
          <input
            type="text"
            {...register("paymentProcessor")}
            className={inputBase}
          />
        </div>
        <div className="flex flex-col">
          <label className={labelBase}>Payer Mobile Number</label>
          <input
            type="text"
            {...register("payerMobileNumber")}
            className={inputBase}
          />
        </div>
        <div className="flex flex-col">
          <label className={labelBase}>Payment Instrument Type</label>
          <input
            type="text"
            {...register("paymentInstrumentType")}
            className={inputBase}
          />
        </div>

      </div>

      {/* Footer buttons */}
      <div className="flex items-center justify-end gap-3 ">
        <Button type="button" variant="outline" size="md" onClick={clear}>
          Clear
        </Button>

        <Button type="submit" variant="primary" size="md">
          Apply Filters
        </Button>
      </div>
    </form>
  );
}