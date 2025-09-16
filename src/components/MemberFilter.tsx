import { useForm } from "react-hook-form";
import type { Member } from "../types/member";

type Props = {
  onApply: (filters: Partial<Member>) => void;
  onClear?: () => void;
};

export default function MemberFilter({ onApply, onClear }: Props) {
  const { register, handleSubmit, reset } = useForm<Partial<Member>>();

  const inputBase =
    "h-8 w-full px-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 border rounded-md";
  const labelBase = "mb-1 text-sm font-medium text-gray-700";

  const submit = (data: Partial<Member>) => {
    onApply(data);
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
      <h2 className="text-xl font-semibold text-gray-900">Member Filters</h2>

      <div className="grid [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))] gap-4">
        {/* Member Name */}
        <div className="flex flex-col">
          <label className={labelBase}>Member Name</label>
          <input type="text" {...register("memberName")} className={inputBase} />
        </div>

        {/* Member Code */}
        <div className="flex flex-col">
          <label className={labelBase}>Member Code</label>
          <input type="text" {...register("memberCode")} className={inputBase} />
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

        {/* Charge Category */}
        <div className="flex flex-col">
          <label className={labelBase}>Charge Category</label>
          <input type="text" {...register("chargeCategory")} className={inputBase} />
        </div>

        {/* Allowed Payment Types */}
        <div className="flex flex-col">
          <label className={labelBase}>Allowed Payment Types</label>
          <input type="text" {...register("allowedPaymentTypes")} className={inputBase} />
        </div>

      </div>

      <div className="flex items-center justify-end gap-3">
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
