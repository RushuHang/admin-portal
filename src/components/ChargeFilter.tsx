import { useForm } from "react-hook-form";
import type { FilterCharge } from "../types/FilterCharge";
import Button from "./Button";

type Props = {
  onApply: (filters: FilterCharge) => void;
  onClear?: () => void;
  onClose?: () => void;
  defaultValues?: Partial<FilterCharge>;
};

export default function ChargeFilter({ onApply, onClear, onClose, defaultValues  }: Props) {
   const { register, handleSubmit, reset } = useForm<FilterCharge>({
    defaultValues: defaultValues || {}, // Use default values from parent
  });

  const inputBase =
    "h-8 w-full px-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 border rounded-md";
  const labelBase = "mb-1 text-sm font-medium text-gray-700";

  const submit = (data: FilterCharge) => {
    const parsed: FilterCharge = {
      ...data,
      status: data.status === "" ? undefined : data.status,
    };
    onApply(parsed);
    onClose?.();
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
        <h2 className="text-xl font-semibold text-gray-900">Charge Filters</h2>
      </div>

      <div className="grid [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))] gap-4">
        {/* Charge Code */}
        <div className="flex flex-col">
          <label className={labelBase}>Charge Code</label>
          <input type="text" {...register("chargeCode")} className={inputBase} />
        </div>

        {/* <div className="flex flex-col">
          <label className={labelBase}>Charge Description</label>
          <input type="text" {...register("chargeDescription")} className={inputBase} />
        </div> */}

        {/* Charge Name */}
        <div className="flex flex-col">
          <label className={labelBase}>Charge Name</label>
          <input type="text" {...register("chargeName")} className={inputBase} />
        </div>

        {/* Charge Type */}
        <div className="flex flex-col">
          <label className={labelBase}>Charge Type</label>
          <input type="text" {...register("chargeType")} className={inputBase} />
        </div>

        {/* Currency */}
        <div className="flex flex-col">
          <label className={labelBase}>Currency</label>
          <input type="text" {...register("currency")} className={inputBase} />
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
      </div>

      {/* Footer buttons */}
      <div className="flex items-center justify-end gap-3">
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
