import { useState } from "react";
import type { Transaction } from "../types/transaction";
import TransactionJournal from "./TransactionJournal";
import TransactionNarration from "./TransactionNarration";
import TransactionOverview from "./TransactionOverview";
import TransactionProperties from "./TransactionProperties";

interface TransactionDetailTabsProps {
  transaction?: Transaction;
  onClose?: () => void;
}

const handleStatusUpdate = async (
  transactionId: number, 
  statusType: 'debit' | 'credit', 
  newStatus: 'SUCCESS' | 'FAILED'
) => {
  try {
    // Call your API to update the status
    // await api.patch(`/transaction/${transactionId}/status`, {
    //   statusType,
    //   newStatus
    // });
    
    // Refresh the transaction data
    // await refetchTransaction();
    
    console.log(`Updating ${statusType} status to ${newStatus} for transaction ${transactionId}`);
  } catch (error) {
    console.error('Failed to update status:', error);
  }
};


export default function TransactionViewDetail({ transaction }: TransactionDetailTabsProps) {
  const [activeSection, setActiveSection] = useState<string>("overview");

  if (!transaction || !transaction.transactionId) {
    return <div className="p-4 text-gray-500">No transaction selected.</div>;
  }

  return (
    <div className="bg-white">
      {/* Tabs */}
      <div className="mb-6">
        <div className="grid grid-cols-4 gap-2">
          {[
            { id: "overview", label: "Overview", icon: "pi-file" },
            { id: "journal", label: "Journals", icon: "pi-list" },
            { id: "narration", label: "Narrations", icon: "pi-align-left" },
            { id: "properties", label: "Properties", icon: "pi-cog" },
          ].map((tab) => {
            const isActive = activeSection === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id)}
                className={`flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-all duration-200 whitespace-nowrap rounded-lg ${
                  isActive
                    ? "bg-white text-gray-900 shadow-sm border border-gray-200"
                    : "bg-transparent text-gray-600 hover:bg-gray-50"
                }`}
              >
                <i className={`pi ${tab.icon} text-base`}></i>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Section Content */}
      <div className="mt-6">
        {activeSection === "overview" &&(
          <TransactionOverview transaction={transaction} onStatusUpdate={handleStatusUpdate} />
        )}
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