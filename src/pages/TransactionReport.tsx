import { useEffect, useState } from "react";
import FilterPanel from "../components/FIlterPanel";
import Pagination from "../components/Pagination";
import { getTransactionsResponse } from "../services/transactionApi";
import type { Transaction } from "../types/transaction";
<<<<<<< HEAD
import FilterPanel from "../components/FilterPanel";
=======
>>>>>>> 1acad156860f1936b229871d00e3444078217ea6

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
  const [active, setActive] = useState(false);
  const [rows, setRows] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        setError(null);
<<<<<<< HEAD

        const res = await getTransactionsResponse(page, pageSize);
=======
        const res = await getTransactionsResponse(1, 1000, "REMI");
>>>>>>> 1acad156860f1936b229871d00e3444078217ea6
        if (!mounted) return;
        setRows(res.data);
      } catch (e: any) {
        if (!mounted) return;
        setError(e?.message ?? "Failed to load transactions");
        setRows([]);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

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

      {active && <FilterPanel />}

      {loading && (
        <div className="mt-6 text-sm text-gray-600">Loading transactions…</div>
      )}
      {error && <div className="mt-6 text-sm text-red-600">Error: {error}</div>}

      {!loading && !error && (
<<<<<<< HEAD
        <>
          <div className="relative mt-5 max-h-[400px] overflow-y-auto">
            <table className="min-w-full border border-gray-200 shadow-sm rounded-lg border-separate border-spacing-0">
              <thead className="text-gray-500 uppercase text-sm z-10 whitespace-nowrap">
                <tr>
                  <th className="px-4 py-2 bg-gray-300 sticky top-0 z-30 w-[72px] min-w-[72px] text-center shadow-[8px_0_8px_-8px_rgba(0,0,0,0.08)]">
                    S.N.
                  </th>
                  <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                    transaction Date
                  </th>
                  <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                    client Request UniqueId
                  </th>
                  <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                    category Name
                  </th>
                  <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                    category Code
                  </th>
                  <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                    Currency
                  </th>
                  <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                    transaction Amount
                  </th>
                  <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                    fee Amount
                  </th>
                  <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                    payment Status
                  </th>
                  <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                    customer Remarks
                  </th>
                  <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                    debtor BankId
                  </th>
                  <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                    debit Bank Account Number
                  </th>
                  <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                    creditor Bank Id
                  </th>
                  <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                    credit Bank Account Number
                  </th>

                  <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                    member Name
                  </th>
                  <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                    member Code
                  </th>

                  <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                    payment Processor
                  </th>
                  <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                    payer Mobile Number
                  </th>
                  <th className="px-4 py-2 sticky top-0 bg-gray-300 z-30">
                    payment Instrument Type
                  </th>
                  <th className="px-4 py-2 sticky right-0 top-0 bg-gray-300 z-40 w-[160px] min-w-[160px] shadow-[inset_8px_0_8px_-8px_rgba(0,0,0,0.1)]">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="text-gray-600 text-sm">
                {rows.map((row, i) => {
                  const sn = (page - 1) * pageSize + i + 1;
                  const statusKey = row.paymentStatus.toLowerCase();
                  return (
                    <tr
                      key={`${row.transactionId}-${sn}`}
                      className="hover:bg-gray-50"
                    >
                      <td className="px-4 py-2 text-center z-10 w-[72px] min-w-[72px] shadow-[8px_0_8px_-8px_rgba(0,0,0,0.06)]">
                        {sn}
                      </td>
                      <td className="px-4 py-2">
                        {new Date(row.transactionDate).toLocaleString()}
                      </td>
                      <td className="px-4 py-2">{row.clientRequestUniqueId}</td>
                      <td className="px-4 py-2">{row.categoryName}</td>
                      <td className="px-4 py-2">{row.categoryCode}</td>
                      <td className="px-4 py-2">{row.currency}</td>
                      <td className="px-4 py-2 text-end">
                        {formatNPR(row.transactionAmount)}
                      </td>
                      <td className="px-4 py-2 text-end">
                        {row.feeAmount == null
                          ? "—"
                          : ` ${formatNPR(row.feeAmount)}`}
                      </td>
                      <td className="px-4 py-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            statusClasses[statusKey] ||
                            "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {row.paymentStatus}
                        </span>
                      </td>
                      <td className="px-4 py-2">
                        {row.customerRemarks ?? "—"}
                      </td>
                      <td className="px-4 py-2 text-end">{row.debtorBankId}</td>
                      <td className="px-4 py-2">
                        {row.debitBankAccountNumber}
                      </td>
                      <td className="px-4 py-2 text-end">
                        {row.creditorBankId}
                      </td>
                      <td className="px-4 py-2">
                        {row.creditBankAccountNumber}
                      </td>

                      <td className="px-4 py-2">{row.memberName}</td>
                      <td className="px-4 py-2">{row.memberCode}</td>

                      <td className="px-4 py-2">{row.paymentProcessor}</td>
                      <td className="px-4 py-2 text-right">
                        {row.payerMobileNumber}
                      </td>
                      <td className="px-4 py-2">{row.paymentInstrumentType}</td>
                      <td className="px-4 py-2 text-center sticky right-0 z-10 w-[160px] min-w-[160px] bg-gray-50">
                        <i className="pi pi-ellipsis-v text-[15px] text-gray-800"></i>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-3 flex items-center justify-end gap-2">
            <span className="text-sm text-gray-600">
              Showing <b>{total === 0 ? 0 : startIdx}</b>–<b>{endIdx}</b> of{" "}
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
        </>
=======
        <Pagination data={rows} initialPageSize={10}>
          {(pagedRows, startIdx) => (
            <div className="relative mt-5 max-h-[400px] overflow-y-auto">
              <table className="min-w-full border bg-white border-gray-200 shadow-sm rounded-lg border-separate border-spacing-0">
                <thead className="text-gray-700 uppercase text-sm whitespace-nowrap">
                  <tr>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0 z-10 text-center w-[72px]">
                      S.N.
                    </th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Transaction Date</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Client Request Unique Id</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Category Name</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Category Code</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Currency</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Transaction Amount</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Fee Amount</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Payment Status</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Customer Remarks</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Debtor BankId</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Debit Bank Account Number</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Creditor Bank Id</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Credit Bank Account Number</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Member Name</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Member Code</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Payment Processor</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Payer Mobile Number</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Payment Instrument Type</th>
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
                      <tr key={`${row.transactionId}-${sn}`} className="hover:bg-gray-50">
                        <td className="px-4 py-2 border-b border-gray-200 text-center">
                          {sn}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200">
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
                        <td className="px-4 py-2 border-b border-gray-200">{row.currency}</td>
                        <td className="px-4 py-2 border-b border-gray-200 text-end">
                          {formatNPR(row.transactionAmount)}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200 text-end">
                          {row.feeAmount == null ? "—" : formatNPR(row.feeAmount)}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              statusClasses[statusKey] || "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {row.paymentStatus}
                          </span>
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200">
                          {row.customerRemarks ?? "—"}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200">{row.debtorBankId}</td>
                        <td className="px-4 py-2 border-b border-gray-200">
                          {row.debitBankAccountNumber}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200">
                          {row.creditorBankId}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200">
                          {row.creditBankAccountNumber}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200">{row.memberName}</td>
                        <td className="px-4 py-2 border-b border-gray-200">{row.memberCode}</td>
                        <td className="px-4 py-2 border-b border-gray-200">{row.paymentProcessor}</td>
                        <td className="px-4 py-2 border-b border-gray-200">{row.payerMobileNumber}</td>
                        <td className="px-4 py-2 border-b border-gray-200">
                          {row.paymentInstrumentType}
                        </td>
                        <td className="px-4 py-2 border-b border-gray-200 text-center sticky right-0 z-10 w-[160px] min-w-[160px] bg-white">
                          <i className="pi pi-ellipsis-v text-[15px] text-gray-800"></i>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Pagination>
>>>>>>> 1acad156860f1936b229871d00e3444078217ea6
      )}
    </div>
  );
}
