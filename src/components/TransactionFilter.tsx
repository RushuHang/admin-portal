import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { getMemberNames } from "../services/transactionApi";
import type { FilterTransaction } from "../types/FilterTransaction";
import Button from "./Button";

type Props = {
  onApply: (filters: FilterTransaction) => void;
  onClear?: () => void;
  onClose?: () => void;
  selectedSessionId?: string | null;
  selectedFromDate?: string | null;
  selectedToDate?: string | null;
  defaultValues?: Partial<FilterTransaction>;
};

export default function TransactionFilter({
  onApply,
  onClear,
  onClose,
  selectedSessionId,
  selectedFromDate,
  selectedToDate,
  defaultValues,
}: Props) {
  const { register, handleSubmit, reset, setValue, watch } =
    useForm<FilterTransaction>({
      defaultValues: defaultValues || {},
    });

  const [memberNames, setMemberNames] = useState<string[]>([]);
  const [loadingMembers, setLoadingMembers] = useState(false);

  useEffect(() => {
    const fetchMemberNames = async () => {
      try {
        setLoadingMembers(true);
        const names = await getMemberNames();
        setMemberNames(names);
      } catch (error) {
        console.error("Failed to load member names:", error);
      } finally {
        setLoadingMembers(false);
      }
    };
    fetchMemberNames();
  }, []);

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
    if (selectedFromDate && selectedToDate) {
      setValue("dateRange", "custom");
      setValue("fromDate", selectedFromDate);
      setValue("toDate", selectedToDate);
    }
  }, [selectedFromDate, selectedToDate, setValue]);

  const submit = (data: FilterTransaction) => {
    const cleaned = Object.fromEntries(
      Object.entries(data).filter(
        ([_, v]) => v !== "" && v !== undefined && v !== null
      )
    ) as FilterTransaction;
    // Parse numeric fields and clean up the data similar to bank filters
    const parsed: FilterTransaction = {
      ...cleaned,
      transactionId: data.transactionId
        ? Number(data.transactionId)
        : undefined,
      debtorBankCode: data.debtorBankCode
        ? Number(data.debtorBankCode)
        : undefined,
      creditorBankCode: data.creditorBankCode
        ? Number(data.creditorBankCode)
        : undefined,
      sessionId: data.sessionId ? Number(data.sessionId) : undefined,
    };
    onApply(parsed);
    onClose?.();
  };

  const clear = () => {
    // reset();
    reset({
      dateRange: "",
      fromDate: "",
      toDate: "",
      memberName: "",
      transactionId: undefined,
      memberTransactionId: "",
      networkReferenceId: "",
      sessionId: undefined,
      overallStatus: undefined,
      amount: undefined,
      debtorBankName: "",
      debitBankAccountNumber: "",
      debtorAccountName: "",
      creditorBankName: "",
      creditBankAccountNumber: "",
      creditorAccountName: "",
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
        <h2 className="text-xl font-semibold text-gray-900">
          Transaction Filters
        </h2>
      </div>

      <div className="grid [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))] gap-4">
        {/* Date Range */}
        <div className="flex flex-col">
          <label className={labelBase}>Date Range</label>
          <select {...register("dateRange")} className={inputBase}>
            <option value="">-- Select --</option>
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
          <label className={labelBase}>Member Name</label>
          <select {...register("memberName")} className={inputBase}>
            <option value="">-- Select Member --</option>
            {loadingMembers ? (
              <option disabled>Loading...</option>
            ) : (
              memberNames.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))
            )}
          </select>
        </div>

        {/* Transaction Details */}
        <div className="flex flex-col">
          <label className={labelBase}>Transaction ID</label>
          <input
            type="text"
            {...register("transactionId")}
            className={inputBase}
          />
        </div>
        <div className="flex flex-col">
          <label className={labelBase}>Member Transaction ID</label>
          <input
            type="text"
            {...register("memberTransactionId")}
            className={inputBase}
          />
        </div>
        {/* <div className="flex flex-col">
          <label className={labelBase}>Network Reference ID</label>
          <input
            type="text"
            {...register("networkReferenceId")}
            className={inputBase}
          />
        </div> */}

        {/* Currency & Status */}
        <div className="flex flex-col">
          <label className={labelBase}>Session ID</label>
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

        <div className="flex flex-col">
          <label className={labelBase}>Overall Status</label>
          <select {...register("overallStatus")} className={inputBase}>
            <option value="">ALL</option>
            <option value="SUCCESS">SUCCESS</option>
            <option value="PENDING">PENDING</option>
            <option value="FAILED">FAILED</option>
            <option value="SUCCESS">REVERSED</option>
            <option value="SUCCESS">TIME OUT</option>
          </select>
        </div>

        {/* Amount Fields */}
        {/* <div className="flex flex-col">
          <label className={labelBase}>amount</label>
          <input
            type="number"
            step="0.01"
            {...register("amount")}
            className={inputBase}
          />
        </div> */}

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
          <label className={labelBase}>Debtor Account Number</label>
          <input
            type="text"
            {...register("debitBankAccountNumber")}
            className={inputBase}
          />
        </div>
        <div className="flex flex-col">
          <label className={labelBase}>Debtor Account Name</label>
          <input
            type="text"
            {...register("debtorAccountName")}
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
          <label className={labelBase}>Creditor Account Number</label>
          <input
            type="text"
            {...register("creditBankAccountNumber")}
            className={inputBase}
          />
        </div>
        <div className="flex flex-col">
          <label className={labelBase}>Creditor Account Name</label>
          <input
            type="text"
            {...register("creditorAccountName")}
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
