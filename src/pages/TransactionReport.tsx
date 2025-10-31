import { RefreshCw } from "lucide-react";
import { Fragment, useEffect, useState } from "react";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import Loader from "../components/Loader";
import Pagination from "../components/Pagination";
import TransactionFilter from "../components/TransactionFilter";
import { checkTransactionStatus, getTransactionById, getTransactionsFilter } from "../services/transactionApi";
import type { FilterTransaction } from "../types/FilterTransaction";
import type { Transaction } from "../types/transaction";
import TransactionViewDetail from "./TransactionViewDetail";

const formatNPR = (n?: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "decimal",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n??0);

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
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedTransactionId, setSelectedTransactionId] = useState<number | null>(null);
  const [selectedTransactionDetail, setSelectedTransactionDetail] = useState<Transaction | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [active, setActive] = useState(false);
  const [currentFilters, setCurrentFilters] = useState<Partial<FilterTransaction>>({});
  const [currentPage, setCurrentPage] = useState(1);
  const [currentPageSize, setCurrentPageSize] = useState(50);

  // Single source of truth for fetching transactions
  const fetchTransactions = async (page: number = currentPage, pageSize: number = currentPageSize) => {
    setLoading(true);
    setError(false);
    try {
      const data = await getTransactionsFilter(currentFilters, page, pageSize);
      setTransactions(data.items);
      setTotal(data.total);
      setCurrentPage(page);
      setCurrentPageSize(pageSize);
    } catch (err) {
      console.error("Failed to fetch transactions:", err);
      setError(true);
      setTransactions([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  // Initial load and when filters change
  useEffect(() => {
    const initialFilters: Partial<FilterTransaction> = {};

    if (selectedSessionId) {
      initialFilters.sessionId = Number(selectedSessionId);
      setActive(true);
    }

    setCurrentFilters(initialFilters);
    setCurrentPage(1); // Reset to page 1
    fetchTransactions(1, currentPageSize);
  }, [selectedSessionId]);

  // Refetch when currentFilters changes (but not on initial mount)
  useEffect(() => {
    // Skip the first render (initial mount is handled above)
    if (Object.keys(currentFilters).length > 0 || !selectedSessionId) {
      fetchTransactions(1, currentPageSize);
    }
  }, [currentFilters]);

  const handleApplyFilters = (filters: FilterTransaction) => {
    setCurrentFilters(filters);
    setActive(false);
  };

  const handleClearFilters = () => {
    setCurrentFilters({});
    setActive(true);
  };

  const handlePageChange = async (page?: number, pageSize?: number) => {
    await fetchTransactions(page ?? currentPage, pageSize ?? currentPageSize);
  };


  const handleRowClick = async (transactionId: number) => {
    if (selectedTransactionId === transactionId) {
      setSelectedTransactionId(null);
      setSelectedTransactionDetail(null);
      return;
    }
    setSelectedTransactionId(transactionId);
    setDetailLoading(true);
    try {
      const data = await getTransactionById(transactionId);
      setSelectedTransactionDetail(data);
    } catch (err) {
      console.error("Failed to fetch transaction detail:", err);
      setSelectedTransactionDetail(null);
    } finally {
      setDetailLoading(false);
    }
  };

  if (loading && transactions.length === 0) return <Loader />;

  if (error) {
    return (
      <div className="p-6">
        <EmptyState
          type="error"
          context="transactions"
          onAction={() => fetchTransactions()}
        />
      </div>
    );
  }

  const handleStatusCheck = async (transaction: Transaction, statusType: "debit" | "credit") => {
    try {
      console.log(`Checking ${statusType} status for transaction ID:`, transaction.transactionId);
      const updatedTransaction = await checkTransactionStatus(transaction.transactionId);

      setTransactions((prev) =>
        prev.map((t) =>
          t.transactionId === transaction.transactionId ? { ...t, ...updatedTransaction } : t
        )
      );

      // If the selected transaction detail is open, also update that
      if (selectedTransactionId === transaction.transactionId) {
        setSelectedTransactionDetail((prev) => (prev ? { ...prev, ...updatedTransaction } : prev));
      }
    } catch (err) {
      console.error(`Failed to check ${statusType} status:`, err);
    }
  };

  return (
    <div className="py-4 px-2 space-y-6">
      {/* Filter Toggle */}
      <div className="flex justify-between gap-3 items-center">
        <h1 className="text-3xl font-bold text-slate-900">Transaction Reports</h1>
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
          onClose={() => setActive(false)}
          defaultValues={currentFilters}
          selectedSessionId={selectedSessionId}
          selectedFromDate={selectedFromDate}
          selectedToDate={selectedToDate}
        />
      )}

      {/* Table with server-side pagination */}
      <Pagination<Transaction>
        data={transactions}
        total={total}
        initialPageSize={50}
        pageSizeOptions={[10, 25, 50, 100]}
        onPageChange={handlePageChange}
      >
        {(pagedTransactions, startIdx) => (
          <div className="relative mt-5 overflow-y-auto">
            {loading && (
              <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-20">
                <Loader />
              </div>
            )}
            <table className="min-w-full border bg-white border-gray-200 shadow-sm rounded-lg border-separate border-spacing-0">
              <thead className="text-gray-700 uppercase text-sm">
                <tr>
                  <th className="px-3 py-2 bg-gray-200 sticky top-0 z-10 text-center w-[50px]">S.N.</th>
                  <th className="px-3 py-2 bg-gray-200 sticky top-0">Transaction Date</th>
                  <th className="px-3 py-2 bg-gray-200 sticky top-0">Member Name</th>
                  <th className="px-3 py-2 bg-gray-200 sticky top-0">Member Transaction Id</th>
                  <th className="px-3 py-2 bg-gray-200 sticky top-0">Amount</th>
                  <th className="px-3 py-2 bg-gray-200 sticky top-0">Charge Amount</th>
                  <th className="px-3 py-2 bg-gray-200 sticky top-0">Debtor Bank</th>
                  <th className="px-3 py-2 bg-gray-200 sticky top-0">Creditor Bank</th>
                  <th className="px-3 py-2 bg-gray-200 sticky top-0">Debit Status</th>
                  <th className="px-3 py-2 bg-gray-200 sticky top-0">Credit Status</th>
                  <th className="px-3 py-2 bg-gray-200 sticky top-0">Overall</th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm">
                {pagedTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={11} className="text-center px-4 py-10 text-gray-500 italic border-b border-gray-200">
                      No transactions found for your filter.
                    </td>
                  </tr>
                ) : (
                  pagedTransactions.map((transaction, i) => (
                    <Fragment key={transaction.transactionId}>
                      <tr
                        onClick={() => handleRowClick(transaction.transactionId)}
                        className={`hover:bg-gray-50 cursor-pointer ${selectedTransactionId === transaction.transactionId ? "bg-blue-50 border-l-4 border-blue-500" : ""
                          }`}
                      >
                        <td className="px-3 py-2 border-b border-gray-200 text-center">{startIdx + i + 1}</td>
                        <td className="px-3 py-2 border-b border-gray-200 text-left">{new Date(transaction.transactionDate).toLocaleString()}</td>
                        <td className="px-3 py-2 border-b border-gray-200 text-left">{transaction.memberName}</td>
                        <td className="px-3 py-2 border-b border-gray-200 text-left">{transaction.memberTransactionId}</td>
                        <td className="px-3 py-2 border-b border-gray-200 text-left">NPR {formatNPR(transaction.amount)}</td>
                        <td className="px-3 py-2 border-b border-gray-200 text-right">
                          <span>{transaction.currency}</span>
                          <span className="p-1.5">{formatNPR(transaction.chargeAmount)}</span>
                        </td>
                        <td className="px-3 py-2 border-b border-gray-200 text-left">{transaction.debtorBankName}</td>
                        <td className="px-3 py-2 border-b border-gray-200 text-left">{transaction.creditorBankName}</td>
                        <td className="px-3 py-2 border-b border-gray-200 text-left">
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusClasses[transaction.debitStatus] || "bg-gray-100 text-gray-700"}`}>
                              {transaction.debitStatus || "Pending"}
                            </span>
                            {transaction.debitStatus === "PENDING" && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleStatusCheck(transaction, "debit");
                                }}
                                className="p-1 h-6 w-6 rounded hover:bg-gray-100 flex items-center justify-center"
                                title="Check Debit Status"
                              >
                                <RefreshCw className="w-3 h-3 text-gray-600" />
                              </button>
                            )}
                          </div>
                        </td>
                        <td className="px-3 py-2 border-b border-gray-200 text-left">
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusClasses[transaction.creditStatus] || "bg-gray-100 text-gray-700"}`}>
                              {transaction.creditStatus || "Pending"}
                            </span>
                            {transaction.creditStatus === "PENDING" && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleStatusCheck(transaction, "credit");
                                }}
                                className="p-1 h-6 w-6 rounded hover:bg-gray-100 flex items-center justify-center"
                                title="Check Credit Status"
                              >
                                <RefreshCw className="w-3 h-3 text-gray-600" />
                              </button>
                            )}
                          </div>
                        </td>
                        <td className="px-3 py-2 border-b border-gray-200 text-left">
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusClasses[transaction.overallStatus] || "bg-gray-100 text-gray-700"}`}>
                            {transaction.overallStatus}
                          </span>
                        </td>
                      </tr>

                      {selectedTransactionId === transaction.transactionId && (
                        <tr>
                          <td colSpan={11} className="bg-gray-50 border-b border-gray-200 p-0">
                            {detailLoading ? (
                              <div className="flex justify-center items-center p-6">
                                <Loader />
                              </div>
                            ) : selectedTransactionDetail ? (
                              <div className="p-6 bg-white border-l-4 border-blue-500">
                                <div className="flex justify-between items-center mb-4">
                                  <h3 className="text-lg font-semibold text-gray-800">Transaction Details</h3>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedTransactionId(null);
                                      setSelectedTransactionDetail(null);
                                    }}
                                    className="text-gray-500 hover:text-gray-800 p-2 hover:bg-gray-100 rounded"
                                  >
                                    <i className="pi pi-times text-sm"></i>
                                  </button>
                                </div>
                                <TransactionViewDetail transaction={selectedTransactionDetail} onClose={() => setSelectedTransactionId(null)} />
                              </div>
                            ) : (
                              <div className="text-gray-500 p-6 text-center">No detail found.</div>
                            )}
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </Pagination>
    </div>
  );
}