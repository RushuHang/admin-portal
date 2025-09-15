import { useState } from "react";
interface PaginationProps<T> {
  data: T[];
  initialPage?: number;
  initialPageSize?: number;
  pageSizeOptions?: number[];
  children: (pagedData: T[], startIdx: number) => React.ReactNode;
}

export default function Pagination<T>({
  data,
  initialPage = 1,
  initialPageSize = 5,
  pageSizeOptions = [5, 10, 20, 50],
  children,
}: PaginationProps<T>) {
  const [page, setPage] = useState(initialPage);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const total = data?.length ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const startIdx = total === 0 ? 0 : (page - 1) * pageSize;
  const endIdx = Math.min(page * pageSize, total);
   const pagedData = data?.slice(startIdx, endIdx) ?? [];

  const handlePageChange = (newPage: number) => setPage(Math.min(Math.max(1, newPage), totalPages));
  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setPage(1);
  };

  return (
    <div>
      {/* Render the paged data */}
      {children(pagedData, startIdx)}

      {/* Pagination Controls */}
      <div className="mt-3 flex items-center justify-end gap-4">
        <span className="text-sm text-gray-600">
          Showing <b>{startIdx + 1}</b>–<b>{endIdx}</b> of <b>{total}</b>
        </span>
        <button
          className="px-3 border rounded disabled:opacity-40"
          onClick={() => handlePageChange(1)}
          disabled={page === 1}
        >
          «
        </button>
        <button
          className="px-3 border rounded disabled:opacity-40"
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 1}
        >
          ‹
        </button>
        <span className="px-2 text-sm">
          Page {page} / {totalPages}
        </span>
        <button
          className="px-3 border rounded disabled:opacity-40"
          onClick={() => handlePageChange(page + 1)}
          disabled={page === totalPages}
        >
          ›
        </button>
        <button
          className="px-3 border rounded disabled:opacity-40"
          onClick={() => handlePageChange(totalPages)}
          disabled={page === totalPages}
        >
          »
        </button>

        <label className="ml-3 text-sm text-gray-600">
          Rows:
          <select
            className="ml-2 border rounded px-2 py-1"
            value={pageSize}
            onChange={(e) => handlePageSizeChange(Number(e.target.value))}
          >
            {pageSizeOptions.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
