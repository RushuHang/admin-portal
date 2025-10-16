import { useEffect, useState } from "react";
import { getJournals } from "../services/transactionApi";
import type { Journal } from "../types/transaction";

export default function TransactionJournal({ transactionId }: { transactionId: number }) {
  // State for journals without id and transactionEntryId
  const [journals, setJournals] = useState<Omit<Journal, "id" | "transactionEntryId">[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!transactionId) return;
    setLoading(true);

    getJournals(transactionId)
      .then((data) => setJournals(data ?? []))
      .catch((err) => console.error("Error fetching journals:", err))
      .finally(() => setLoading(false));
  }, [transactionId]);

  if (loading) return null;
  if (!journals.length) return null;

  // Dynamically generate headers from first record
  const headers = Object.keys(journals[0]) as (keyof typeof journals[0])[];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mt-6">
      <div className="flex mb-4 items-center">
        <h2 className="text-xl font-semibold text-gray-900">Transaction Journals</h2>
        <span className="ml-2 bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
          {journals.length} journals
        </span>
      </div>

      <div className="border border-gray-200 rounded-lg">
        <div className="max-h-64 overflow-y-auto">
          <table className="min-w-full border-collapse ">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 border-b border-gray-200">
                S.N.
              </th>
              {headers.map((h) => (
                <th
                  key={h as string}
                  className="px-6 py-3 text-left text-sm font-semibold text-gray-700 border-b border-gray-200 capitalize whitespace-nowrap"
                >
                  {String(h).replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase())}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {journals.map((j, idx) => (
              <tr key={idx} className="hover:bg-gray-50 transition">
                <td className="px-6 py-3 text-sm text-gray-700">{idx + 1}</td>
                {headers.map((h) => (
                  <td key={h as string} className="px-6 py-3 text-sm text-gray-700 whitespace-nowrap">
                    {j[h] ?? "-"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
}
