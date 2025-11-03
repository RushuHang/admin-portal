export default function SettlementDetailsFilter() {
  const inputBase =
    "h-8 w-full px-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 border rounded-md";
  const labelBase = "mb-1 text-sm font-medium text-gray-700";
  return (
    <>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">
          Transaction Filters
        </h2>
      </div>
      <div className="grid [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))] gap-4">
        {/* Date Range */}
        <div className="flex flex-col">
          <label className={labelBase}>Date Range</label>
          <select aria-label="dateRange" className={inputBase}>
            <option value="">-- Select --</option>
            <option value="today">Today</option>
            <option value="custom">Custom</option>
          </select>
        </div>
      </div>
    </>
  );
}
