import { useEffect, useState } from "react";
import { getJournals } from "../services/transactionApi";
import type { Journal } from "../types/transaction";

export default function TransactionJournal({ transactionId }: { transactionId: number }) {
  const [journals, setJournals] = useState<Journal[] | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const data = await getJournals(transactionId);
        // normalize: backend might return null, so force it to []
        setJournals(data ?? []);
      } catch (err) {
        console.error("Failed to fetch journals:", err);
        setJournals([]);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [transactionId]);

  if (loading) {
    return <div className="p-6">Loading journals...</div>;
  }

  if (!journals || journals.length === 0) {
    return (
      <div className="mt-6 bg-white rounded-lg shadow-sm p-6 text-center text-gray-500">
        <i className="pi pi-info-circle text-3xl mb-2"></i>
        <p>No journal entries found for this transaction.</p>
      </div>
    );
  }

  return (
    <div className="mt-6 bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold mb-4">
        Transaction Journals ({journals.length})
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border-b">S.N.</th>
              <th className="px-4 py-2 border-b">Account ID</th>
              <th className="px-4 py-2 border-b">Account Name</th>
              <th className="px-4 py-2 border-b">Bank Code</th>
              <th className="px-4 py-2 border-b">Branch Code</th>
              <th className="px-4 py-2 border-b">Entry Type</th>
              <th className="px-4 py-2 border-b">Fund Flow</th>
              <th className="px-4 py-2 border-b">ISO Txn ID</th>
              <th className="px-4 py-2 border-b">Narration 1</th>
              <th className="px-4 py-2 border-b">Narration 2</th>
              <th className="px-4 py-2 border-b">Narration 3</th>
              <th className="px-4 py-2 border-b">Status</th>
            </tr>
          </thead>
          <tbody>
            {journals.map((j, idx) => (
              <tr key={j.id ?? idx} className="hover:bg-gray-50">
                <td className="px-4 py-2 border-b">{idx + 1}</td>
                <td className="px-4 py-2 border-b">{j.accountId ?? "-"}</td>
                <td className="px-4 py-2 border-b">{j.accountName ?? "-"}</td>
                <td className="px-4 py-2 border-b">{j.bankCode ?? "-"}</td>
                <td className="px-4 py-2 border-b">{j.branchCode ?? "-"}</td>
                <td className="px-4 py-2 border-b">{j.entryType ?? "-"}</td>
                <td className="px-4 py-2 border-b">{j.fundFlow ?? "-"}</td>
                <td className="px-4 py-2 border-b">{j.isoTxnId ?? "-"}</td>
                <td className="px-4 py-2 border-b">{j.narrationOne ?? "-"}</td>
                <td className="px-4 py-2 border-b">{j.narrationTwo ?? "-"}</td>
                <td className="px-4 py-2 border-b">{j.narrationThree ?? "-"}</td>
                <td className="px-4 py-2 border-b">{j.status ?? "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
