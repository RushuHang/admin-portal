import { OverlayPanel } from "primereact/overlaypanel";
import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import Button from "../components/Button";
// import EmptyState from "../components/EmptyState";
import Loader from "../components/Loader";
import Pagination from "../components/Pagination";
import TransactionFilter from "../components/TransactionFilter";
import { getTransactions, getTransactionsFilter } from "../services/transactionApi";
import type { FilterTransaction } from "../types/FilterTransaction";
import type { Transaction } from "../types/transaction";

const formatNPR = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);

const statusClasses: Record<string, string> = {
  SUCCESS: "bg-green-100 text-green-700",
  PENDING: "bg-yellow-100 text-yellow-700",
  FAILED: "bg-red-100 text-red-700",
};

export default function TransactionReport({
  selectedSessionId,
  selectedFromDate,
  selectedToDate,
}: {
  selectedSessionId?: string | null;
  selectedFromDate?: string | null;
  selectedToDate?: string | null;
}) {
  const op = useRef<OverlayPanel>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  // const [error, setError] = useState(false);
  const [selectedTransactionId, setSelectedTransactionId] = useState<number | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    async function fetchTransactions() {
      setLoading(true);
      // setError(false);
      try {
        if (selectedSessionId) {
          const data = await getTransactionsFilter({ sessionId: Number(selectedSessionId) });
          setTransactions(data);
          setActive(true);
        } else {
          const data = await getTransactions();
          setTransactions(data);
        }
      } catch (err) {
        console.error("Failed to fetch transactions:", err);
        // setError(true);
      } finally {
        setLoading(false);
      }
    }
    fetchTransactions();
  }, [selectedSessionId]);

  const handleApplyFilters = async (filters: FilterTransaction) => {
    try {
      setLoading(true);
      // setError(false);
      const data = await getTransactionsFilter(filters);
      setTransactions(data);
      setActive(false);
    } catch (err) {
      console.error("Failed to filter transactions:", err);
      // setError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleClearFilters = async () => {
    try {
      setLoading(true);
      // setError(false);
      const data = await getTransactions();
      setTransactions(data);
      setActive(false);
    } catch (err) {
      console.error("Failed to reset transactions:", err);
      // setError(true);
    } finally {
      setLoading(false);
    }
  };

  // const handleModifySearch = () => {
  //   setActive(true);
  // };

  if (loading) {
    return (
      <Loader/>
    );
  }

  // Empty / Error state
  // if (!loading && (transactions.length === 0 || error)) {
  //   return (
  //     <div className="p-6">
  //       <EmptyState
  //         type={error ? "error" : "no-data"}
  //         context="transactions"
  //         onAction={error ? () => window.location.reload() : handleModifySearch}
  //       />
  //     </div>
  //   );
  // }

  return (
    <div className="p-6">
      {/* Filter Toggle */}
      <div className="flex justify-end gap-3 items-center">
        <Button
          icon={<i className={`pi pi-filter text-base ${active ? "text-primary-blue" : "text-black"}`} />}
          onClick={() => setActive(!active)}
          variant="text"
          className={`${active ? "text-primary-blue" : "text-black"}`}
        >
          Filter
        </Button>
      </div>

      {active && (
        <TransactionFilter
          onApply={handleApplyFilters}
          onClear={handleClearFilters}
          selectedSessionId={selectedSessionId}
          selectedFromDate={selectedFromDate}
          selectedToDate={selectedToDate}
        />
      )}

      {/* Table */}
          <Pagination data={transactions} initialPageSize={10}>
          {(pagedTransactions, startIdx) => (
            <div className="relative mt-5 max-h-[400px] overflow-y-auto">
              <table className="min-w-full border bg-white border-gray-200 shadow-sm rounded-lg border-separate border-spacing-0">
                <thead className="text-gray-700 uppercase text-sm whitespace-nowrap">
                  <tr>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0 z-10 text-center w-[50px]">S.N.</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Transaction Date</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Client Request Unique Id</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Category Name</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Category Code</th>
                    {/* <th className="px-4 py-2 bg-gray-200 sticky top-0">Currency</th> */}
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Transaction Amount</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Fee Amount</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Payment Status</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Session Id</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Customer Remarks</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Debtor Bank</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Debit Bank Account Number</th>
                    <th className="px-4 py-2 bg-gray-200 sticky top-0">Creditor Bank</th>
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
                  {pagedTransactions.map((transaction, i) => (
                    <tr key={transaction.transactionId} className="hover:bg-gray-50">
                      <td className="px-4 py-2 border-b border-gray-200 text-center">{startIdx + i + 1}</td>
                      <td className="px-4 py-2 border-b border-gray-200 whitespace-nowrap text-left">
                        {new Date(transaction.transactionDate).toLocaleString()}
                      </td>
                      <td className="px-4 py-2 border-b border-gray-200 text-left">{transaction.clientRequestUniqueId}</td>
                      <td className="px-4 py-2 border-b border-gray-200 whitespace-nowrap text-left">{transaction.categoryName ?? "-"}</td>
                      <td className="px-4 py-2 border-b border-gray-200 text-left">{transaction.categoryCode ?? "-"}</td>
                      {/* <td className="px-4 py-2 border-b border-gray-200 text-left"></td> */}
                      <td className="px-4 py-2 border-b border-gray-200 text-right">
                        <span>{transaction.currency}</span>
                        <span className="p-1.5">{formatNPR(transaction.transactionAmount)}</span>
                      </td>
                      <td className="px-4 py-2 border-b border-gray-200 text-right">
                        {transaction.feeAmount == null ? "—" : formatNPR(transaction.feeAmount)}
                      </td>
                      <td className="px-4 py-2 border-b border-gray-200 text-center">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusClasses[transaction.paymentStatus]}`}>
                          {transaction.paymentStatus}
                        </span>
                      </td>
                      <td className="px-4 py-2 border-b border-gray-200 text-left">{transaction.sessionId}</td>
                      <td className="px-4 py-2 border-b border-gray-200 text-left">{transaction.customerRemarks ?? "—"}</td>
                      <td className="px-4 py-2 border-b border-gray-200 text-left">
                        <div className="whitespace-nowrap">{transaction.debtorBankName}</div>
                        <div>({transaction.debtorBankCode})</div>
                      </td>
                      <td className="px-4 py-2 border-b border-gray-200 text-left">{transaction.debitBankAccountNumber}</td>
                      <td className="px-4 py-2 border-b border-gray-200 text-left">
                        <div className="whitespace-nowrap">{transaction.creditorBankName}</div>
                        <div>({transaction.creditorBankCode})</div>
                      </td>
                      <td className="px-4 py-2 border-b border-gray-200 text-left">{transaction.creditBankAccountNumber}</td>
                      <td className="px-4 py-2 border-b border-gray-200 text-left">{transaction.memberName ?? "—"}</td>
                      <td className="px-4 py-2 border-b border-gray-200 text-left">{transaction.memberCode ?? "—"}</td>
                      <td className="px-4 py-2 border-b border-gray-200 text-left">{transaction.paymentProcessor ?? "—"}</td>
                      <td className="px-4 py-2 border-b border-gray-200 text-left">{transaction.payerMobileNumber ?? "—"}</td>
                      <td className="px-4 py-2 border-b border-gray-200 text-left">{transaction.paymentInstrumentType ?? "—"}</td>
                      <td className="px-4 py-2 border-b border-gray-200 text-center sticky right-0 z-20 w-[160px] min-w-[160px] bg-white">
                        <button
                          aria-label="More options"
                          onClick={(e) => {
                            setSelectedTransactionId(transaction.transactionId);
                            op.current?.toggle(e);
                          }}
                          className="p-1 hover:bg-gray-100 rounded"
                        >
                          <i className="pi pi-ellipsis-v text-[15px] text-gray-800"></i>
                        </button>

                        <OverlayPanel ref={op} showCloseIcon={false} dismissable className="p-0">
                          {selectedTransactionId && (
                            <NavLink
                              to={`/transactions/${selectedTransactionId}`}
                              onClick={() => op.current?.hide()}
                              className="block w-28 text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                              View Detail
                            </NavLink>
                          )}
                        </OverlayPanel>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Pagination>
    </div>
  );
}
