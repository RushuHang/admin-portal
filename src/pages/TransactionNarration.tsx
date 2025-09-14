import { useEffect, useState } from "react";
import { getNarrations } from "../services/transactionApi";
import type { Narration } from "../types/transaction";

export default function TransactionNarration({ transactionId }: { transactionId: number }) {
  const [narrations, setNarrations] = useState<Narration[] | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const data = await getNarrations(transactionId);
        setNarrations(data ?? []); // always an array
      } catch (err) {
        console.error("Failed to fetch narrations:", err);
        setNarrations([]); // fallback to empty
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [transactionId]);

  if (loading) {
    return <div className="p-6">Loading narration...</div>;
  }

  if (!narrations || narrations.length === 0) {
    return (
      // <div className="mt-6 bg-white rounded-lg shadow-sm p-6 text-center text-gray-500">
      //   <i className="pi pi-info-circle text-3xl mb-2"></i>
      //   <p>No narration found for this transaction.</p>
      // </div>
      null
    );
  }

  // Dynamically generate headers
  const headers = Object.keys(narrations[0] ?? {});

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mt-6">
      <div className="flex mb-4 items-center">
        <h2 className="text-xl font-semibold text-gray-900">
          Transaction Narration
        </h2>
        <span className="ml-2 bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
          {narrations.length} narrations
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded-lg">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 border-b border-gray-200">
                S.N.
              </th>
              {headers.map((h) => (
                <th
                  key={h}
                  className="px-6 py-3 text-left text-sm font-semibold text-gray-700 border-b border-gray-200 capitalize whitespace-nowrap"
                >
                  {h.replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase())}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {narrations.map((n, idx) => (
              <tr key={n.id ?? idx} className="hover:bg-gray-50 transition">
                <td className="px-6 py-3 text-sm text-gray-700">{idx + 1}</td>
                {headers.map((h) => (
                  <td key={h} className="px-6 py-3 text-sm text-gray-700 ">
                    {n[h as keyof Narration] ?? "-"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
