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
      <div className="mt-6 bg-white rounded-lg shadow-sm p-6 text-center text-gray-500">
        <i className="pi pi-info-circle text-3xl mb-2"></i>
        <p>No narration found for this transaction.</p>
      </div>
    );
  }

  // Dynamically generate headers
  const headers = Object.keys(narrations[0] ?? {});

  return (
    <div className="mt-6 bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold mb-4">
        Transaction Narration ({narrations.length})
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border-b">S.N.</th>
              {headers.map((h) => (
                <th key={h} className="px-4 py-2 border-b capitalize">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {narrations.map((n, idx) => (
              <tr key={n.id ?? idx} className="hover:bg-gray-50">
                <td className="px-4 py-2 border-b">{idx + 1}</td>
                {headers.map((h) => (
                  <td key={h} className="px-4 py-2 border-b">
                    {(n as any)[h] ?? "-"}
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
