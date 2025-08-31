import { useMemo, useState } from "react";
import FilterPanel from "../components/FIlterPanel";
import data from "../data/data.json";

type Row = {
  transactionDate: string;
  clientRequestUniqueId: string;
  credit_bank_account_number: string;
  currency: string;
  customer_remarks: string;
  debit_bank_account_number: string;
  fee_amount: number;
  payment_status: string;
  transaction_amount: number;
  creditor_bank_id: string;
  debtor_bank_id: string;
  member_name: string;
  member_code: string;
  category_name: string;
  category_code: string;
  payment_processor: string;
  payer_mobile_number: string;
  payment_instrument_type: string;
};

const formatNPR = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);

const statusClasses: Record<string, string> = {
  success: "bg-green-100 text-green-700",
  pending: "bg-yellow-100 text-yellow-700",
  failed: "bg-red-100 text-red-700",
};

export default function Transaction() {
  const [active, setActive] = useState(false);

  // Pagination state
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Derived pagination values
  const total = data.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const startIdx = (page - 1) * pageSize;
  const endIdx = Math.min(startIdx + pageSize, total);

  // Current page slice
  const paginated = useMemo<Row[]>(
    () => data.slice(startIdx, endIdx),
    [startIdx, endIdx]
  );

  // Pager actions
  const goTo = (p: number) => setPage(Math.min(Math.max(1, p), totalPages));
  const onChangePageSize = (val: number) => {
    setPageSize(val);
    setPage(1);
  };

  return (
    <div className="p-6">
      {/* Filter toggle */}
      <div className="flex justify-end gap-3 items-center">
        <span className="text-gray-700 font-sans font-semibold text-lg tracking-wide">
          Filter
        </span>

        <button
          type="button"
          aria-label={active ? "Deactivate filter" : "Activate filter"}
          onClick={() => setActive(!active)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
            active ? "bg-blue-600" : "bg-gray-300"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
              active ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </div>

      {active && (
        <FilterPanel onSelect={(field) => console.log("Selected:", field)} />
      )}

      <div className="relative mt-5 max-h-[400px] overflow-y-auto">
        <table className="min-w-full border border-gray-200 shadow-sm rounded-lg border-separate border-spacing-0">
          <thead className=" text-gray-500 uppercase text-sm z-10">
            <tr>
              {/* S.N. sticky left */}
              <th className="px-4 py-2 bg-gray-300 sticky top-0 z-30 w-[72px] min-w-[72px] shadow-[8px_0_8px_-8px_rgba(0,0,0,0.08)] text-center">
                S.N.
              </th>
              <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                transactionDate
              </th>
              <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                clientRequestUniqueId
              </th>
              <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                credit_bank_account_number
              </th>
              <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                currency
              </th>
              <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                customer_remarks
              </th>
              <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                debit_bank_account_number
              </th>
              <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                fee_amount
              </th>
              <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                payment_status
              </th>
              <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                transaction_amount
              </th>
              <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                creditor_bank_id
              </th>
              <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                debtor_bank_id
              </th>
              <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                member_name
              </th>
              <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                member_code
              </th>
              <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                category_name
              </th>
              <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                category_code
              </th>
              <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                payment_processor
              </th>
              <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                payer_mobile_number
              </th>
              <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                payment_instrument_type
              </th>
              <th className="px-4 py-2 sticky right-0 top-0 bg-gray-300 z-40 w-[160px] min-w-[160px] shadow-[inset_8px_0_8px_-8px_rgba(0,0,0,0.1)]">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="text-gray-600 text-sm">
            {paginated.map((row: Row, i: number) => {
              const sn = startIdx + i + 1;
              const statusKey = row.payment_status.toLowerCase();
              return (
                <tr key={sn} className="hover:bg-gray-50">
                  {/* S.N. sticky left */}
                  <td className="px-4 py-2 text-center bg-white z-10 w-[72px] min-w-[72px] shadow-[8px_0_8px_-8px_rgba(0,0,0,0.06)]">
                    {sn}
                  </td>

                  <td className="px-4 py-2 ">
                    {new Date(row.transactionDate).toLocaleString()}
                  </td>
                  <td className="px-4 py-2">{row.clientRequestUniqueId}</td>
                  <td className="px-4 py-2">
                    {row.credit_bank_account_number}
                  </td>
                  <td className="px-4 py-2">{row.currency}</td>
                  <td className="px-4 py-2">{row.customer_remarks}</td>
                  <td className="px-4 py-2">{row.debit_bank_account_number}</td>
                  <td className="px-4 py-2 text-end">
                    रु {formatNPR(row.fee_amount)}
                  </td>

                  <td className="px-4 py-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        statusClasses[statusKey] || "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {row.payment_status}
                    </span>
                  </td>

                  <td className="px-4 py-2 text-end">
                    रु {formatNPR(row.transaction_amount)}
                  </td>
                  <td className="px-4 py-2">{row.creditor_bank_id}</td>
                  <td className="px-4 py-2">{row.debtor_bank_id}</td>
                  <td className="px-4 py-2">{row.member_name}</td>
                  <td className="px-4 py-2">{row.member_code}</td>
                  <td className="px-4 py-2">{row.category_name}</td>
                  <td className="px-4 py-2">{row.category_code}</td>
                  <td className="px-4 py-2">{row.payment_processor}</td>
                  <td className="px-4 py-2 text-right">
                    {row.payer_mobile_number}
                  </td>
                  <td className="px-4 py-2">{row.payment_instrument_type}</td>

                  {/* Actions sticky right */}
                  <td className="px-4 py-2 text-center sticky right-0 bg-white z-10 w-[160px] min-w-[160px] shadow-[inset_8px_0_8px_-8px_rgba(0,0,0,0.06)]">
                    <i className="pi pi-ellipsis-v text-[15px] text-gray-800"></i>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-3 flex items-center justify-end gap-2">
        <span className="text-sm text-gray-600">
          Showing <b>{total === 0 ? 0 : startIdx + 1}</b>–<b>{endIdx}</b> of{" "}
          <b>{total}</b>
        </span>
        <button
          className="px-2 py-1 border rounded disabled:opacity-40"
          onClick={() => goTo(1)}
          disabled={page === 1}
        >
          «
        </button>
        <button
          className="px-2 py-1 border rounded disabled:opacity-40"
          onClick={() => goTo(page - 1)}
          disabled={page === 1}
        >
          ‹
        </button>
        <span className="px-2 text-sm">
          Page {page} / {totalPages}
        </span>
        <button
          className="px-2 py-1 border rounded disabled:opacity-40"
          onClick={() => goTo(page + 1)}
          disabled={page === totalPages}
        >
          ›
        </button>
        <button
          className="px-2 py-1 border rounded disabled:opacity-40"
          onClick={() => goTo(totalPages)}
          disabled={page === totalPages}
        >
          »
        </button>

        {/* Page size selector */}
        <label className="ml-3 text-sm text-gray-600">
          Rows:
          <select
            className="ml-2 border rounded px-2 py-1"
            value={pageSize}
            onChange={(e) => onChangePageSize(Number(e.target.value))}
          >
            {[5, 10, 20, 50, 100].map((n) => (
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
