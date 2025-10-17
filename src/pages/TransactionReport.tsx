import { useEffect, useState } from "react";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import Loader from "../components/Loader";
import Pagination from "../components/Pagination";
import TransactionFilter from "../components/TransactionFilter";
import { getTransactionById, getTransactions, getTransactionsFilter } from "../services/transactionApi";
import type { FilterTransaction } from "../types/FilterTransaction";
import type { Transaction } from "../types/transaction";
import TransactionViewDetail from "./TransactionViewDetail";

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
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedTransactionId, setSelectedTransactionId] = useState<number | null>(null);
  const [selectedTransactionDetail, setSelectedTransactionDetail] = useState<Transaction | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [active, setActive] = useState(false);
  const [currentFilters, setCurrentFilters] = useState<Partial<FilterTransaction>>({});

  const fetchTransactions = async () => {
    setLoading(true);
    setError(false);
    try {
      const data = await getTransactions();
      setTransactions(data);
    } catch (err) {
      console.error("Failed to fetch transactions:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchInitialTransactions = async () => {
      setLoading(true);
      setError(false);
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
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialTransactions();
  }, [selectedSessionId]);

  const handleApplyFilters = async (filters: FilterTransaction) => {
    try {
      setLoading(true);
      setError(false);
      const data = await getTransactionsFilter(filters);
      setTransactions(data);
      setCurrentFilters(filters);
      setActive(false);
    } catch (err) {
      console.error("Failed to filter transactions:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleClearFilters = async () => {
    try {
      setLoading(true);
      setError(false);
      const data = await getTransactions();
      setTransactions(data);
      setCurrentFilters({});
      setActive(false);
    } catch (err) {
      console.error("Failed to reset transactions:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleCloseDetail = () => {
    setSelectedTransactionId(null);
    setSelectedTransactionDetail(null);
  };

  const handleRowClick = async (transactionId: number) => {
    if (selectedTransactionId === transactionId) {
      handleCloseDetail();
      return;
    }

    setSelectedTransactionId(transactionId);
    setDetailLoading(true);
    try {
      const data = await getTransactionById(transactionId);
      setSelectedTransactionDetail(data);
    } catch (err) {
      console.error("Failed to fetch transaction detail:", err);
    } finally {
      setDetailLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  // Empty / Error state
  if (error || (transactions.length === 0 && !active)) {
    return (
      <div className="p-6">
        <EmptyState
          type={error ? "error" : "no-data"}
          context="transactions"
          onAction={error ? fetchTransactions : () => setActive(true)}
        />
      </div>
    );
  }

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

      {/* Table */}
      <Pagination data={transactions} initialPageSize={10}>
        {(pagedTransactions, startIdx) => (
          <div className="relative mt-5 overflow-y-auto">
            <table className="min-w-full border bg-white border-gray-200 shadow-sm rounded-lg border-separate border-spacing-0">
              <thead className="text-gray-700 uppercase text-sm ">
                <tr>
                  <th className="px-3 py-2 bg-gray-200 sticky top-0 z-10 text-center w-[50px]">S.N.</th>
                  <th className="px-3 py-2 bg-gray-200 sticky top-0">Transaction Date</th>
                  <th className="px-3 py-2 bg-gray-200 sticky top-0">Client Name</th>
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
                    <td
                      colSpan={11}
                      className="text-start px-120 py-10 text-gray-500 italic border-b border-gray-200"
                    >
                      No transactions found for your filter.
                    </td>
                  </tr>
                ) : (
                  pagedTransactions.map((transaction, i) => (
                    <>
                      <tr
                        key={transaction.transactionId}
                        onClick={() => handleRowClick(transaction.transactionId)}
                        className={`hover:bg-gray-50 cursor-pointer ${selectedTransactionId === transaction.transactionId ? "bg-blue-50 border-l-4 border-blue-500" : ""
                          }`}
                      >
                        <td className="px-3 py-2 border-b border-gray-200 text-center">{startIdx + i + 1}</td>
                        <td className="px-3 py-2 border-b border-gray-200 text-left">
                          {new Date(transaction.transactionDate).toLocaleString()}
                        </td>
                        <td className="px-3 py-2 border-b border-gray-200 text-left">{transaction.clientName}</td>
                        <td className="px-3 py-2 border-b border-gray-200 text-left">{transaction.memberTransactionId}</td>
                        <td className="px-3 py-2 border-b border-gray-200 text-left">{transaction.amount}</td>
                        <td className="px-3 py-2 border-b border-gray-200 text-right">
                          <span>{transaction.currency}</span>
                          <span className="p-1.5">{formatNPR(transaction.chargeAmount)}</span>
                        </td>
                        <td className="px-3 py-2 border-b border-gray-200 text-left">
                          <div className="">{transaction.debtorBankName}</div>
                          <div>({transaction.debtorBankCode})</div>
                        </td>
                        <td className="px-3 py-2 border-b border-gray-200 text-left">
                          <div className="">{transaction.creditorBankName}</div>
                          <div>({transaction.creditorBankCode})</div>
                        </td>
                        <td className="px-3 py-2 border-b border-gray-200 text-left">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-semibold ${statusClasses[transaction.debitStatus] || "bg-gray-100 text-gray-700"
                              }`}
                          >
                            {transaction.debitStatus}
                          </span>
                        </td>
                        <td className="px-3 py-2 border-b border-gray-200 text-left">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-semibold ${statusClasses[transaction.creditStatus] || "bg-gray-100 text-gray-700"
                              }`}
                          >
                            {transaction.creditStatus}
                          </span>
                        </td>
                        <td className="px-3 py-2 border-b border-gray-200 text-left">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-semibold ${statusClasses[transaction.overallStatus] || "bg-gray-100 text-gray-700"
                              }`}
                          >
                            {transaction.overallStatus}
                          </span>
                        </td>
                      </tr>

                      {/* Expandable Detail Row */}
                      {selectedTransactionId === transaction.transactionId && (
                        <tr key={`detail-${transaction.transactionId}`}>
                          <td colSpan={11} className="bg-gray-50 border-b border-gray-200 p-0">
                            {detailLoading ? (
                              <div className="flex justify-center items-center p-6">
                                <Loader />
                              </div>
                            ) : selectedTransactionDetail ? (
                              <div className="p-6 bg-white border-l-4 border-blue-500">
                                <div className="flex justify-between items-center mb-4">
                                  <h3 className="text-lg font-semibold text-gray-800">
                                    Transaction Details
                                  </h3>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleCloseDetail();
                                    }}
                                    className="text-gray-500 hover:text-gray-800 p-2 hover:bg-gray-100 rounded"
                                  >
                                    <i className="pi pi-times text-sm"></i>
                                  </button>
                                </div>
                                <TransactionViewDetail transaction={selectedTransactionDetail} onClose={handleCloseDetail} />
                              </div>
                            ) : (
                              <div className="text-gray-500 p-6 text-center">No detail found.</div>
                            )}
                          </td>
                        </tr>
                      )}
                    </>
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
