// pages/TransactionReport.tsx
import { useEffect, useState } from "react";
import Pagination from "../components/Pagination";
import {
  getTransactions,
  getTransactionsFilter,
} from "../services/transactionApi";
import type { Transaction } from "../types/transaction";
import type { TransactionFilter } from "../types/transactionFilter";
import Filter from "../components/Filter";
import { OverlayPanel } from "primereact/overlaypanel"; //for view detail
import { useRef } from "react"; //for view detail
import { NavLink } from "react-router-dom";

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

export default function TransactionReport() {
  const op = useRef<OverlayPanel>(null); //for view detail
  const [active, setActive] = useState(false);
  const [rows, setRows] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // load all
  const loadAll = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await getTransactions();
      setRows(res.data);
    } catch (e: any) {
      setError(e?.message ?? "Failed to load transactions");
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      await loadAll();
    })();
    return () => {};
  }, []);

  // apply filters
  const handleApply = async (filters: TransactionFilter) => {
    try {
      setLoading(true);
      setError(null);
      // Pass undefined to page/pageSize → server returns all filtered results
      // If you want server paging, pass (page, pageSize) instead.
      const res = await getTransactionsFilter(undefined, undefined, filters);
      setRows(res.data);
      setActive(false); // hide filter after apply (optional)
    } catch (e: any) {
      setError(e?.message ?? "Failed to filter transactions");
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  // clear → reset form AND reload all
  const handleClear = async () => {
    await loadAll();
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

      {active && <Filter onApply={handleApply} onClear={handleClear} />}

      {loading && (
        <div className="mt-6 text-sm text-gray-600">Loading transactions…</div>
      )}
      {error && <div className="mt-6 text-sm text-red-600">Error: {error}</div>}

      {!loading && !error && (
        <Pagination data={rows} initialPageSize={10}>
          {(pagedRows, startIdx) => (
            <div className="relative mt-5 max-h-[400px] overflow-y-auto">
              <table className="min-w-full border bg-white border-gray-200 shadow-sm rounded-lg border-separate border-spacing-0">
                <thead className="text-gray-700 uppercase text-sm whitespace-nowrap">
                  <tr>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0 z-10 text-center w-[72px]">
                      S.N.
                    </th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">
                      Transaction Date
                    </th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">
                      Client Request Unique Id
                    </th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">
                      Category Name
                    </th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">
                      Category Code
                    </th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">
                      Currency
                    </th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">
                      Transaction Amount
                    </th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">
                      Fee Amount
                    </th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">
                      Payment Status
                    </th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">
                      Customer Remarks
                    </th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">
                      Debtor BankId
                    </th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">
                      Debit Bank Account Number
                    </th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">
                      Creditor Bank Id
                    </th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">
                      Credit Bank Account Number
                    </th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">
                      Member Name
                    </th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">
                      Member Code
                    </th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">
                      Payment Processor
                    </th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">
                      Payer Mobile Number
                    </th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">
                      Payment Instrument Type
                    </th>
                    <th className="px-4 py-2 sticky right-0 top-0 bg-gray-200 z-40 w-[160px] min-w-[160px] shadow-[inset_8px_0_8px_-8px_rgba(0,0,0,0.1)]">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="text-gray-600 text-sm">
                  {pagedRows.map((row, i) => {
                    const sn = startIdx + i + 1;
                    const statusKey = row.paymentStatus.toLowerCase();
                    return (
                      <tr
                        key={`${row.transactionId}-${sn}`}
                        className="hover:bg-gray-50"
                      >
                        <td className="px-4 py-2 border-b border-gray-200 text-center">
                          {sn}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200 whitespace-nowrap">
                          {new Date(row.transactionDate).toLocaleString()}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200">
                          {row.clientRequestUniqueId}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200 whitespace-nowrap">
                          {row.categoryName}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200">
                          {row.categoryCode}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200">
                          {row.currency}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200 text-end">
                          {formatNPR(row.transactionAmount)}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200 text-end">
                          {row.feeAmount == null
                            ? "—"
                            : formatNPR(row.feeAmount)}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              statusClasses[statusKey] ||
                              "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {row.paymentStatus}
                          </span>
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200">
                          {row.customerRemarks ?? "—"}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200">
                          {row.debtorBankId}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200">
                          {row.debitBankAccountNumber}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200">
                          {row.creditorBankId}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200">
                          {row.creditBankAccountNumber}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200">
                          {row.memberName}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200">
                          {row.memberCode}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200">
                          {row.paymentProcessor}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200">
                          {row.payerMobileNumber}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200">
                          {row.paymentInstrumentType}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200 text-center sticky right-0 z-20 w-[160px] min-w-[160px] bg-white">
                          <button
                            aria-label="More options"
                            onClick={(e) => op.current?.toggle(e)}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <i className="pi pi-ellipsis-v text-[15px] text-gray-800"></i>
                          </button>

                          <OverlayPanel
                            ref={op}
                            showCloseIcon={false}
                            dismissable
                            className="p-0"
                          >
                            <NavLink
                              to={`/transaction/${row.transactionId}`}
                              onClick={() => {
                                op.current?.hide();
                                // openSidebar();
                              }}
                              className="block w-28 text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                              View Detail
                            </NavLink>
                          </OverlayPanel>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Pagination>
      )}
    </div>
  );
}
