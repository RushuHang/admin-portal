import type { FC } from "react";
import { InfoField } from "../components/Info";
import type { Bank } from "../types/bank";

const statusClasses: Record<string, string> = {
  ACTIVE: "bg-green-100 text-green-700 border-green-200",
  INACTIVE: "bg-red-100 text-red-700 border-red-200",
};

const statusIcons: Record<string, React.ReactNode> = {
  ACTIVE: <i className="pi pi-check-circle text-green-600 text-sm"></i>,
  INACTIVE: <i className="pi pi-times-circle text-red-600 text-sm"></i>,
};

const BankAccounts: FC<{ accounts: Bank["accounts"] }> = ({ accounts }) => {
  if (!accounts || accounts.length === 0) return null;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <div className="flex items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-900">Bank Accounts</h2>
        <span className="ml-2 bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
          {accounts.length} accounts
        </span>
      </div>

      <div className="space-y-3">
        {accounts.map((account) => (
          <div
            key={account.id}
            className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors duration-200"
          >
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <InfoField label="Account Number" value={account.accountNumber} />
              <InfoField label="Account Name" value={account.accountName} />
              <InfoField label="Account Type" value={account.accountType} />
              <InfoField label="Branch Code" value={account.branchCode} />
              <InfoField label="Currency" value={account.currency} />
              <InfoField
                label="Status"
                value={
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      statusClasses[account.status] || "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {statusIcons[account.status]}
                    <span className="ml-1">{account.status}</span>
                  </span>
                }
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BankAccounts;
