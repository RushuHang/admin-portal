import { useCallback, useEffect, useState } from "react";
import type { Transaction } from "../types/transaction";

interface PaginationProps<T> {
  fetchPage?: (
    page: number,
    pageSize: number
  ) => Promise<{
    items: T[];
    total: number;
    pageSizeOptions?: number[];
  }>; // optional for client-side pagination

  data?: T[]; // client-side data
  total?: number; // optional total for client-side
  initialPage?: number;
  initialPageSize?: number;
  pageSizeOptions?: number[];
  onPageChange?: (page?: number, pageSize?: number) => Promise<void>;
  children: (pagedData: T[], startIdx: number) => React.ReactNode;
}

export interface PaginatedTransactions {
  items: Transaction[];
  total: number;
}

export default function Pagination<T>({
  fetchPage,
  data = [],
  initialPage = 1,
  initialPageSize = 5,
  children,
  pageSizeOptions: initialOptions,
  total: clientTotal,
  onPageChange,
}: PaginationProps<T>) {
  const [page, setPage] = useState(initialPage);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [total, setTotal] = useState(clientTotal || 0);
  const [pagedData, setPagedData] = useState<T[]>([]);
  const [pageSizeOptions, setPageSizeOptions] = useState<number[]>(
    initialOptions || [initialPageSize]
  );

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const startIdx = total === 0 ? 0 : (page - 1) * pageSize;

  const loadData = useCallback(async () => {
    if (fetchPage) {
      // Server-side
      const result = await fetchPage(page, pageSize);
      setPagedData(result.items);
      setTotal(result.total);
      if (result.pageSizeOptions) setPageSizeOptions(result.pageSizeOptions);
    } else {
      // Client-side - don't paginate here, show all data
      setPagedData(data);
      setTotal(clientTotal ?? data.length);
    }
  }, [fetchPage, page, pageSize, data, clientTotal]);

  useEffect(() => {
    if (fetchPage) {
      loadData();
    } else {
      // For client-side with parent managing pagination
      setPagedData(data);
      setTotal(clientTotal ?? data.length);
    }
  }, [data, clientTotal, loadData, fetchPage]);

  const handlePageChange = async (newPage: number) => {
    const validPage = Math.min(Math.max(1, newPage), totalPages);
    setPage(validPage);
    if (onPageChange) {
      await onPageChange(validPage, pageSize);
    }
  };

  const handlePageSizeChange = async (size: number) => {
    setPageSize(size);
    setPage(1);
    if (onPageChange) {
      await onPageChange(1, size);
    }
  };

  return (
    <div>
      {children(pagedData, startIdx)}

      <div className="mt-3 flex items-center justify-end gap-4">
        <span className="text-sm text-gray-600">
          Showing <b>{startIdx + 1}</b>–
          <b>{Math.min(startIdx + pagedData.length, total)}</b> of{" "}
          <b>{total}</b>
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
