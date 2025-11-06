import { useForm } from "react-hook-form";
import Button from "./Button";

export type SessionFilters = {
  sessionId?: string[]; // e.g. ["100847","100900"]
  sessionDate?: string; // "YYYY-MM-DD"
  status?: "ACTIVE" | "CALCULATED" | "PREPARED" | string;
};

type Props = {
  onApply: (filters: SessionFilters) => void;
  onClear?: () => void;
  onClose?: () => void;
  defaultValues?: Partial<SessionFilters>;
};

type FormValues = {
  sessionIdsText?: string; // comma-separated: "100847, 100900"
  sessionDate?: string;
  status?: SessionFilters["status"] | "";
};

export default function SettlementDetailsFilter({
  onApply,
  onClear,
  onClose,
  defaultValues,
}: Props) {
  const { register, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      sessionIdsText: defaultValues?.sessionId?.length
        ? defaultValues.sessionId.join(",")
        : "",
      sessionDate: defaultValues?.sessionDate || "",
      status: (defaultValues?.status as FormValues["status"]) ?? "",
    },
  });

  const inputBase =
    "h-8 w-full px-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 border rounded-md";
  const labelBase = "mb-1 text-sm font-medium text-gray-700";

  const submit = (data: FormValues) => {
    const ids =
      data.sessionIdsText
        ?.split(",")
        .map((s) => s.trim())
        .filter(Boolean) || [];

    const payload: SessionFilters = {
      sessionId: ids.length ? ids : undefined,
      sessionDate: data.sessionDate || undefined,
      status: (data.status as SessionFilters["status"]) || undefined,
    };

    onApply(payload);
    onClose?.();
  };

  const clear = () => {
    reset({ sessionIdsText: "", sessionDate: "", status: "" });
    onClear?.();
  };

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="w-full rounded-xl bg-white p-6 space-y-6 mt-2"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Session Filters</h2>
      </div>

      <div className="grid [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))] gap-4">
        {/* Session IDs (comma separated) */}
        <div className="flex flex-col">
          <label className={labelBase}>Session ID(s)</label>
          <input
            type="text"
            placeholder="e.g. 100847, 100900"
            {...register("sessionIdsText")}
            className={inputBase}
          />
          <p className="text-[12px] text-gray-500 mt-1">
            Separate multiple IDs with commas.
          </p>
        </div>

        {/* Session Date */}
        <div className="flex flex-col">
          <label className={labelBase}>Session Date</label>
          <input
            type="date"
            {...register("sessionDate")}
            className={inputBase}
          />
        </div>

        {/* Status */}
        <div className="flex flex-col">
          <label className={labelBase}>Status</label>
          <select {...register("status")} className={inputBase}>
            <option value="">ALL</option>
            <option value="ACTIVE">ACTIVE</option>
            <option value="CALCULATED">CALCULATED</option>
            <option value="PREPARED">PREPARED</option>
          </select>
        </div>
      </div>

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
