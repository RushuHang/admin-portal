import { useForm } from "react-hook-form";
import type { FilterBank } from "../types/FilterBank";

type Props = {
    onApply: (filters: FilterBank) => void;
    onClear?: () => void;
};

export default function BankFilter({ onApply, onClear }: Props) {
    const { register, handleSubmit, reset } = useForm<FilterBank>();

    const inputBase =
        "h-8 w-full px-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 border rounded-md";
    const labelBase = "mb-1 text-sm font-medium text-gray-700";

    const submit = (data: FilterBank) => {
        const parsed: FilterBank = {
            ...data,
            accountPaymentEnabled:
                data.accountPaymentEnabled === "" ? undefined : data.accountPaymentEnabled === "true",
            mobilePaymentEnabled:
                data.mobilePaymentEnabled === "" ? undefined : data.mobilePaymentEnabled === "true",
        };
        onApply(parsed);
    };

    const clear = () => {
        reset();
        onClear?.();
    };

    return (
        <form
            onSubmit={handleSubmit(submit)}
            className="w-full max-w-7xl rounded-xl bg-white p-6 space-y-6 mt-2"
        >
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Bank Filters</h2>
            </div>

            <div className="grid [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))] gap-4">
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
                {/* Bank Code */}
                <div className="flex flex-col">
                    <label className={labelBase}>Bank Code</label>
                    <input type="text" {...register("bankCode")} className={inputBase} />
                </div>

                {/* Bank Name */}
                <div className="flex flex-col">
                    <label className={labelBase}>Bank Name</label>
                    <input type="text" {...register("bankName")} className={inputBase} />
                </div>

                {/* Commission Account Number */}
                <div className="flex flex-col">
                    <label className={labelBase}>Commission Account Number</label>
                    <input
                        type="text"
                        {...register("commissionAccountNumber")}
                        className={inputBase}
                    />
                </div>

                {/* Default Branch Code */}
                <div className="flex flex-col">
                    <label className={labelBase}>Default Branch Code</label>
                    <input
                        type="text"
                        {...register("defaultBranchCode")}
                        className={inputBase}
                    />
                </div>

                {/* Status */}
                <div className="flex flex-col">
                    <label className={labelBase}>Status</label>
                    <select {...register("status")} className={inputBase}>
                        <option value="">-- Select --</option>
                        <option value="ACTIVE">ACTIVE</option>
                        <option value="INACTIVE">INACTIVE</option>
                    </select>
                </div>

                {/* Swift Code */}
                <div className="flex flex-col">
                    <label className={labelBase}>Swift Code</label>
                    <input type="text" {...register("swiftCode")} className={inputBase} />
                </div>

                {/* Validation URL */}
                <div className="flex flex-col">
                    <label className={labelBase}>Account Validation URL</label>
                    <input
                        type="text"
                        {...register("accountValidationUrl")}
                        className={inputBase}
                    />
                </div>

                {/* Validation Username */}
                {/* <div className="flex flex-col">
                    <label className={labelBase}>Account Validation Username</label>
                    <input
                        type="text"
                        {...register("accountValidationUsername")}
                        className={inputBase}
                    />
                </div> */}

                {/* Payment Processor */}
                <div className="flex flex-col">
                    <label className={labelBase}>Payment Processor</label>
                    <input
                        type="text"
                        {...register("paymentProcessor")}
                        className={inputBase}
                    />
                </div>

                {/* Toggles */}
                <div className="flex flex-col">
                    <label className={labelBase}>Account Payment Enabled</label>
                    <select {...register("accountPaymentEnabled")} className={inputBase}>
                        <option value="">-- Select --</option>
                        <option value="true">Yes</option>
                        <option value="false">No</option>
                    </select>
                </div>

                <div className="flex flex-col">
                    <label className={labelBase}>Mobile Payment Enabled</label>
                    <select {...register("mobilePaymentEnabled")} className={inputBase}>
                        <option value="">-- Select --</option>
                        <option value="true">Yes</option>
                        <option value="false">No</option>
                    </select>
                </div>
            </div>

            {/* Footer buttons */}
            <div className="flex items-center justify-end gap-3 ">
                <button
                    type="button"
                    onClick={clear}
                    className="h-10 rounded-md border px-4 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                    Clear
                </button>
                <button
                    type="submit"
                    className="h-10 rounded-md bg-primary-blue px-5 text-sm font-medium text-white hover:bg-secondary"
                >
                    Apply Filters
                </button>
            </div>
        </form>
    );
}
