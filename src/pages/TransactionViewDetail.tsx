import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { InfoCard, InfoRow } from "../components/Info";
import { getTransactionById } from "../services/transactionApi";
import type { Transaction } from "../types/transaction";
import TransactionJournal from "./TransactionJournal";
import TransactionNarration from "./TransactionNarration";
import TransactionProperties from "./TransactionProperties";

const statusClasses: Record<string, string> = {
  SUCCESS: "bg-green-100 text-green-700 border-green-200",
  PENDING: "bg-yellow-100 text-yellow-700 border-yellow-200",
  FAILED: "bg-red-100 text-red-700 border-red-200",
};

const statusIcons: Record<string, React.ReactNode> = {
  SUCCESS: <i className="pi pi-check-circle text-green-600 text-sm"></i>,
  PENDING: <i className="pi pi-clock text-yellow-600 text-sm"></i>,
  FAILED: <i className="pi pi-times-circle text-red-600 text-sm"></i>,
};

const formatNPR = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);

export default function TransactionViewDetail() {
  const { transactionId } = useParams<{ transactionId: string }>();
  const navigate = useNavigate();
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTransaction() {
      if (!transactionId) {
        setError("Transaction ID not provided");
        setLoading(false);
        return;
      }

      try {
        const data = await getTransactionById(Number(transactionId));
        setTransaction(data);
      } catch (err) {
        console.error("Failed to fetch transaction:", err);
        setError("Failed to load transaction details");
      } finally {
        setLoading(false);
      }
    }

    fetchTransaction();
  }, [transactionId]);

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  if (error || !transaction) {
    return (
      <div className="p-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-blue-600 hover:text-blue-700 mb-6 transition-colors duration-200"
        >
          <i className="pi pi-arrow-left mr-2"></i>
          Back to Transactions
        </button>
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <i className="pi pi-times-circle text-red-500 text-5xl mb-4"></i>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Transaction Not Found
          </h1>
          <p className="text-gray-600 mb-6">
            {error || "The requested transaction could not be found."}
          </p>
          <Link
            to="/transactions"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
          >
            <i className="pi pi-eye mr-2"></i>
            View All Transactions
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-primary-blue hover:text-secondary mb-4 transition-colors duration-200"
          >
            <i className="pi pi-arrow-left mr-2"></i>
            Back to Transaction List
          </button>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Transaction #{transaction.transactionId}
              </h1>
              <div className="flex items-center mt-2">
                <span className="text-lg text-gray-600 mr-4">
                  Date:{" "}
                  {new Date(transaction.transactionDate).toLocaleDateString()}
                </span>
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${statusClasses[transaction.paymentStatus] ||
                    "bg-gray-100 text-gray-700 border-gray-200"
                    }`}
                >
                  {statusIcons[transaction.paymentStatus]}
                  <span className="ml-1">{transaction.paymentStatus}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          {/* Transaction Information */}
          <InfoCard
            title="Transaction Information"
            icon={<i className="pi pi-money-bill text-blue-600"></i>}
          >
            <div className="space-y-1">
              <InfoRow label="Transaction ID" value={transaction.transactionId} />
              <InfoRow
                label="Transaction Date"
                value={new Date(transaction.transactionDate).toLocaleString()}
              />
              <InfoRow
                label="Client Request Unique ID"
                value={transaction.clientRequestUniqueId}
              />
              <InfoRow
                label="Transaction Amount"
                value={`${formatNPR(transaction.transactionAmount)} ${transaction.currency
                  }`}
              />
              <InfoRow
                label="Fee Amount"
                value={
                  transaction.feeAmount
                    ? `${formatNPR(transaction.feeAmount)} ${transaction.currency
                    }`
                    : "No fee"
                }
              />
            </div>
          </InfoCard>

          {/* Account Information */}
          <InfoCard
            title="Account Information"
            icon={<i className="pi pi-credit-card text-blue-600"></i>}
          >
            <div className="space-y-1">
              <InfoRow label="Creditor Bank ID" value={transaction.creditorBankId} />
              <InfoRow
                label="Credit Bank Account"
                value={transaction.creditBankAccountNumber}
              />
              <InfoRow label="Debtor Bank ID" value={transaction.debtorBankId} />
              <InfoRow
                label="Debit Bank Account"
                value={transaction.debitBankAccountNumber}
              />
            </div>
          </InfoCard>

          {/* Category & Member Information */}
          <InfoCard
            title="Category & Member Info"
            icon={<i className="pi pi-tags text-blue-600"></i>}
          >
            <div className="space-y-1">
              <InfoRow label="Category Name" value={transaction.categoryName ?? "-"} />
              <InfoRow label="Category Code" value={transaction.categoryCode ?? "-"} />
              <InfoRow label="Member Name" value={transaction.memberName ?? "-"} />
              <InfoRow label="Member Code" value={transaction.memberCode ?? "-"} />
            </div>
          </InfoCard>
        </div>

        {/* Additional Information */}
        <div className="mt-6">
          <InfoCard
            title="Additional Information"
            icon={<i className="pi pi-info-circle text-blue-600"></i>}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-1">
                <InfoRow
                  label="Payment Processor"
                  value={transaction.paymentProcessor ?? "-"}
                />
                <InfoRow
                  label="Payer Mobile Number"
                  value={transaction.payerMobileNumber ?? "-"}
                />
                <InfoRow
                  label="Payment Instrument Type"
                  value={transaction.paymentInstrumentType ?? "-"}
                />
              </div>
              <div className="space-y-1">
                <InfoRow label="Session ID" value={transaction.sessionId ?? "-"} />
                <InfoRow
                  label="Customer Remarks"
                  value={transaction.customerRemarks ?? "-"}
                />
              </div>
            </div>
          </InfoCard>
        </div>

        {/* Summary Cards */}
        <div className="mt-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Transaction Journal */}
              <div
                onClick={() =>
                  setActiveSection(
                    activeSection === "journal" ? null : "journal"
                  )
                }
                className="cursor-pointer p-4 rounded-lg border-2 border-blue-200 bg-blue-50 hover:bg-blue-100 transition-colors duration-200"
              >
                <h4 className="font-medium text-gray-900">Transaction Journal</h4>
                {/* <p className="text-sm text-gray-600">
                  {transaction.journal && transaction.journal.length > 0
                    ? `${transaction.journal.length} entr${transaction.journal.length > 1 ? "ies" : "y"
                    }`
                    : "No journal entries"}
                </p> */}
                <p className="text-sm text-gray-600">
                  {transaction.journal?.length ? `${transaction.journal.length} entries` : "View journal entries"}
                </p>
              </div>

              {/* Narration */}
              <div
                onClick={() =>
                  setActiveSection(
                    activeSection === "narration" ? null : "narration"
                  )
                }
                className="cursor-pointer p-4 rounded-lg border-2 border-blue-200 bg-blue-50 hover:bg-blue-100 transition-colors duration-200"
              >
                <h4 className="font-medium text-gray-900">Narration</h4>
                {/* <p className="text-sm text-gray-600">
                  {transaction.narration? "Narration available" : "No narration"}
                </p> */}
                <p className="text-sm text-gray-600">
  {transaction.narration && transaction.narration.length > 0
    ? `${transaction.narration.length} entr${transaction.narration.length > 1 ? "ies" : "y"}`
    : "No narration"}
</p>
                {/* <p className="text-sm text-gray-600">
                  {transaction.journal?.length ? `${transaction.journal.length} entries` : "View journal entries"}
                </p> */}
              </div>

              {/* Properties */}
              <div
                onClick={() =>
                  setActiveSection(
                    activeSection === "properties" ? null : "properties"
                  )
                }
                className="cursor-pointer p-4 rounded-lg border-2 border-blue-200 bg-blue-50 hover:bg-blue-100 transition-colors duration-200"
              >
                <h4 className="font-medium text-gray-900">Properties</h4>
                <p className="text-sm text-gray-600">
                  {transaction.properties &&
                    Object.keys(transaction.properties).length > 0
                    ? `${Object.keys(transaction.properties).length} propert${Object.keys(transaction.properties).length > 1
                      ? "ies"
                      : "y"
                    }`
                    : "No properties"}
                </p>
              </div>
            </div>
          </div>
        </div>
        {activeSection === "journal" && (
          <TransactionJournal transactionId={transaction.transactionId} />
        )}

        {activeSection === "narration" && (
          <TransactionNarration transactionId={transaction.transactionId} />
        )}

        {activeSection === "properties" && (
          <TransactionProperties transactionId={transaction.transactionId} />
        )}
      </div>
    </div>
  );
}
