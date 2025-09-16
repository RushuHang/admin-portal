import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Pagination from "../components/Pagination";
import { getMemberByCode } from "../services/memberApi";
import type { MemberTransaction } from "../types/member";

const statusClasses: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-700",
  ACTIVE: "bg-green-100 text-green-700",
  INACTIVE: "bg-red-100 text-red-700",
  SUCCESS: "bg-green-100 text-green-700",
  FAILED: "bg-red-100 text-red-700",
};

const formatNPR = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);

export default function MemberTransactions() {
  const { memberCode } = useParams<{ memberCode: string }>();
  const [transactions, setTransactions] = useState<MemberTransaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (memberCode) {
      getMemberByCode(memberCode)
        .then((res) => setTransactions(res))
        .finally(() => setLoading(false));
    }
  }, [memberCode]);

  if (loading) {
    return <div className="p-6 text-gray-600">Loading transactions...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">
        Transactions for <span className="text-blue-600">{memberCode}</span>
      </h1>

      <Pagination data={transactions} initialPageSize={10}>
        {(pagedTxs, startIdx) => (
          <div className="relative mt-5 max-h-[500px] overflow-y-auto">
            <table className="min-w-full border bg-white border-gray-200 shadow-sm rounded-lg border-separate border-spacing-0">
              <thead className="text-gray-700 uppercase text-sm whitespace-nowrap">
                <tr>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0 z-10 text-center w-[50px]">S.N.</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Transaction Date</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Client Request Unique Id</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Category Name</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Category Code</th>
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
                {pagedTxs.map((tx, i) => (
                  <tr key={`${tx.transactionId}-${i}`} className="hover:bg-gray-50">
                    <td className="px-4 py-2 border-b border-gray-200 text-center">
                      {startIdx + i + 1}
                    </td>
                    <td className="px-4 py-2 border-b border-gray-200 text-left">{tx.clientRequestUniqueId}</td>
                    <td className="px-4 py-2 border-b border-gray-200 whitespace-nowrap text-left">{tx.categoryName ?? "-"}</td>
                    <td className="px-4 py-2 border-b border-gray-200 text-left">{tx.categoryCode ?? "-"}</td>
                    {/* <td className="px-4 py-2 border-b border-gray-200 text-left"></td> */}
                    <td className="px-4 py-2 border-b border-gray-200 text-right">
                      <span>{tx.currency}</span>
                      <span className="p-1.5">{formatNPR(tx.transactionAmount)}</span>
                    </td>
                    <td className="px-4 py-2 border-b border-gray-200 text-right">
                      {tx.feeAmount == null ? "—" : formatNPR(tx.feeAmount)}
                    </td>
                    <td className="px-4 py-2 border-b border-gray-200 text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusClasses[tx.paymentStatus]}`}>
                        {tx.paymentStatus}
                      </span>
                    </td>
                    <td className="px-4 py-2 border-b border-gray-200 text-left">{tx.sessionId}</td>
                    <td className="px-4 py-2 border-b border-gray-200 text-left">{tx.customerRemarks ?? "—"}</td>
                    <td className="px-4 py-2 border-b border-gray-200 text-left">
                      <div className="whitespace-nowrap">{tx.debtorBankName}</div>
                      <div>({tx.debtorBankCode})</div>
                    </td>
                    <td className="px-4 py-2 border-b border-gray-200 text-left">{tx.debitBankAccountNumber}</td>
                    <td className="px-4 py-2 border-b border-gray-200 text-left">
                      <div className="whitespace-nowrap">{tx.creditorBankName}</div>
                      <div>({tx.creditorBankCode})</div>
                    </td>
                    <td className="px-4 py-2 border-b border-gray-200 text-left">{tx.creditBankAccountNumber}</td>
                    <td className="px-4 py-2 border-b border-gray-200 text-left">{tx.memberName ?? "—"}</td>
                    <td className="px-4 py-2 border-b border-gray-200 text-left">{tx.memberCode ?? "—"}</td>
                    <td className="px-4 py-2 border-b border-gray-200 text-left">{tx.paymentProcessor ?? "—"}</td>
                    <td className="px-4 py-2 border-b border-gray-200 text-left">{tx.payerMobileNumber ?? "—"}</td>
                    <td className="px-4 py-2 border-b border-gray-200 text-left">{tx.paymentInstrumentType ?? "—"}</td>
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
