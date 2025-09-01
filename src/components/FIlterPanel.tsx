interface FilterPanelProps {
  onSelect?: (field: string) => void;
}

export default function FilterPanel({ onSelect }: FilterPanelProps) {
  return (
    <div className="mt-3 flex flex-wrap gap-2 bg-gray-200">
      <button
        onClick={() => onSelect?.("transactionDate")}
        className="px-3 py-1 border rounded hover:bg-gray-100"
      >
        transactionDate
      </button>
      <button
        onClick={() => onSelect?.("clientRequestUniqueId")}
        className="px-3 py-1 border rounded hover:bg-gray-100"
      >
        clientRequestUniqueId
      </button>
    </div>
  );
}
