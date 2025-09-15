import type { FC } from "react";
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

  const headers = Object.keys(accounts[0])
    .filter((key) => key !== "id")
    .map((key) => ({
      key,
      label: key
        .replace(/([A-Z])/g, " $1")
        .replace(/^./, (s) => s.toUpperCase()),
    }));

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mt-6">
      <div className="flex justify-between mb-2">
        <div className="flex items-center mb-4">
          <i className="pi pi-bank text-blue-600 mr-2"></i>
          <h2 className="text-xl font-semibold text-gray-900">Bank Accounts</h2>
          <span className="ml-2 bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
            {accounts.length} accounts
          </span>
        </div>
        <div>
          <button className="flex items-center bg-primary-blue hover:bg-secondary text-white font-medium px-4 py-2 rounded-md transition-colors duration-200">
            <i className="pi pi-plus mr-2"></i>
            Add Account
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded-lg">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 border-b border-gray-200">
                S.N.
              </th>
              {headers.map((header) => (
                <th
                  key={header.key}
                  className="px-6 py-3 text-left text-sm font-semibold text-gray-700 border-b border-gray-200"
                >
                  {header.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {accounts.map((account, idx) => (
              <tr key={account.id || idx} className="hover:bg-gray-50 transition">
                <td className="px-6 py-3 text-sm text-gray-700">{idx + 1}</td>
                {headers.map((header) => {
                  if (header.key === "status") {
                    return (
                      <td
                        key={header.key}
                        className="px-6 py-3 text-sm text-gray-700 whitespace-nowrap"
                      >
                        <span
                          className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${statusClasses[account.status] || "bg-gray-100 text-gray-700"
                            }`}
                        >
                          {statusIcons[account.status]}
                          <span className="ml-1">{account.status}</span>
                        </span>
                      </td>
                    );
                  }
                  return (
                    <td
                      key={header.key}
                      className="px-6 py-3 text-sm text-gray-700 whitespace-nowrap"
                    >
                      {account[header.key as keyof typeof account] ?? "-"}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BankAccounts;
