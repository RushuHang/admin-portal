import type { FC } from "react";
import type { Bank } from "../types/bank";

const BankNarration: FC<{ narrations: Bank["narrations"] }> = ({ narrations }) => {
  if (!narrations || narrations.length === 0) return null;

  const headers = Object.keys(narrations[0])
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
          <i className="pi pi-file-text text-blue-600 mr-2"></i>
          <h2 className="text-xl font-semibold text-gray-900">Transaction Narrations</h2>
          <span className="ml-2 bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
            {narrations.length} templates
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
                  className="px-6 py-3 text-left text-sm font-semibold text-gray-700 border-b border-gray-200 whitespace-nowrap"
                >
                  {header.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {narrations.map((narration, idx) => (
              <tr key={narration.id || idx} className="hover:bg-gray-50 transition">
                <td className="px-6 py-3 text-sm text-gray-700">{idx + 1}</td>
                {headers.map((header) => (
                  <td
                    key={header.key}
                    className="px-6 py-3 text-sm text-gray-700 whitespace-nowrap"
                  >
                    {narration[header.key as keyof typeof narration] ?? "-"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BankNarration;
