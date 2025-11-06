import React from "react";

type Props = {
  page: number; // 1-based
  pageSize: number;
  pageSizeOptions?: number[];
  pageDataLength: number; // length of current page's items
  onChange: (page: number, pageSize: number) => void | Promise<void>;
  startIdx: number; // 0-based start index for "Showing x–y"
};

export default function ServerPager({
  page,
  pageSize,
  pageSizeOptions = [10, 20, 50, 100],
  pageDataLength,
  onChange,
  startIdx,
}: Props) {
  // Unknown total: only enable Next when we received a "full" page
  const canPrev = page > 1;
  const canNext = pageDataLength === pageSize;

  const goFirst = () => canPrev && onChange(1, pageSize);
  const goPrev = () => canPrev && onChange(page - 1, pageSize);
  const goNext = () => canNext && onChange(page + 1, pageSize);

  const handlePageSize = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const next = Number(e.target.value);
    if (next !== pageSize) onChange(1, next); // reset to first page
  };

  return (
    <div className="mt-3 flex items-center justify-end gap-4">
      <span className="text-sm text-gray-600">
        Showing <b>{pageDataLength ? startIdx + 1 : 0}</b>–
        <b>{startIdx + pageDataLength}</b>
      </span>

      {/* In unknown-total mode, disable « and » because we don't know last page */}
      <button
        className="px-3 border rounded disabled:opacity-40"
        onClick={goFirst}
        disabled={!canPrev}
        title="First page (unknown total)"
      >
        «
      </button>
      <button
        className="px-3 border rounded disabled:opacity-40"
        onClick={goPrev}
        disabled={!canPrev}
        title="Previous page"
      >
        ‹
      </button>

      <span className="px-2 text-sm">Page {page}</span>

      <button
        className="px-3 border rounded disabled:opacity-40"
        onClick={goNext}
        disabled={!canNext}
        title="Next page"
      >
        ›
      </button>
      <button
        className="px-3 border rounded disabled:opacity-40"
        disabled
        title="Last page unknown"
      >
        »
      </button>

      <label className="ml-3 text-sm text-gray-600">
        Rows:
        <select
          className="ml-2 border rounded px-2 py-1"
          value={pageSize}
          onChange={handlePageSize}
        >
          {pageSizeOptions.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
