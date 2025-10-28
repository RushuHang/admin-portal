// import type { Transaction } from "../types/transaction";

// interface TransactionInlineDetailProps {
//   transaction: Transaction;
// }

// export default function TransactionInlineDetail({ transaction }: TransactionInlineDetailProps) {
//   return (
//     <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm text-sm text-gray-700">
//       <div className="grid grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-6">
//         <div>
//           <span className="font-medium text-gray-900">Transaction ID:</span>{" "}
//           {transaction.transactionId}
//         </div>
//         <div>
//           <span className="font-medium text-gray-900">Status:</span>{" "}
//           <span
//             className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
//               transaction.paymentStatus === "SUCCESS"
//                 ? "bg-green-100 text-green-700"
//                 : transaction.paymentStatus === "FAILED"
//                 ? "bg-red-100 text-red-700"
//                 : "bg-yellow-100 text-yellow-700"
//             }`}
//           >
//             {transaction.paymentStatus}
//           </span>
//         </div>
//         <div>
//           <span className="font-medium text-gray-900">Date:</span>{" "}
//           {new Date(transaction.transactionDate).toLocaleString()}
//         </div>
//         <div>
//           <span className="font-medium text-gray-900">Amount:</span>{" "}
//           {transaction.currency}{" "}
//           {transaction.transactionAmount.toLocaleString()}
//         </div>
//         <div>
//           <span className="font-medium text-gray-900">Fee:</span>{" "}
//           {transaction.feeAmount
//             ? transaction.feeAmount.toLocaleString()
//             : "—"}
//         </div>
//         <div>
//           <span className="font-medium text-gray-900">Category:</span>{" "}
//           {transaction.categoryName ?? "—"}
//         </div>
//         <div>
//           <span className="font-medium text-gray-900">Session ID:</span>{" "}
//           {transaction.sessionId ?? "—"}
//         </div>
//         <div>
//           <span className="font-medium text-gray-900">Debtor Bank:</span>{" "}
//           {transaction.debtorBankName} ({transaction.debtorBankCode})
//         </div>
//         <div>
//           <span className="font-medium text-gray-900">Creditor Bank:</span>{" "}
//           {transaction.creditorBankName} ({transaction.creditorBankCode})
//         </div>
//         <div className="col-span-2 md:col-span-3">
//           <span className="font-medium text-gray-900">Remarks:</span>{" "}
//           {transaction.customerRemarks ?? "—"}
//         </div>
//       </div>
//     </div>
//   );
// }
