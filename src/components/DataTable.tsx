import type { ReactNode } from "react";

interface Column<T> {
  header: string;
  accessor?: keyof T;
  render?: (item: T, index: number) => ReactNode;
  className?: string;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  startIndex?: number;
  emptyMessage?: string;
  maxHeight?: string;
  hideHeader?: boolean; // ✅ added prop
}

export default function DataTable<T>({
  data,
  columns,
  startIndex = 0,
  emptyMessage = "No records found.",
  maxHeight = "400px",
  hideHeader = false, // ✅ added default
}: DataTableProps<T>) {
  return (
    <div className={`relative mt-5 max-h-[${maxHeight}] overflow-y-auto`}>
      <table className="min-w-full border bg-white border-gray-200 shadow-sm rounded-lg border-separate border-spacing-0">
        {/* ✅ Conditionally render header */}
        {!hideHeader && (
          <thead className="text-gray-700 uppercase text-sm whitespace-nowrap">
            <tr>
              <th className="px-4 py-2 bg-gray-200 sticky top-0 z-10 text-center w-[50px]">
                S.N.
              </th>
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  className={`px-4 py-2 bg-gray-200 sticky top-0 text-left ${
                    col.className ?? ""
                  }`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
        )}

        <tbody className="text-gray-600 text-sm">
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length + 1}
                className="text-start px-4 py-10 text-gray-500 italic border-b border-gray-200"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((item, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-4 py-2 border-b border-gray-200 text-center">
                  {startIndex + i + 1}
                </td>
                {columns.map((col, j) => (
                  <td
                    key={j}
                    className={`px-4 py-2 border-b border-gray-200 ${
                      col.className ?? "text-left"
                    }`}
                  >
                    {col.render
                      ? col.render(item, i)
                      : (item[col.accessor as keyof T] as ReactNode)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
