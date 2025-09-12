import { useEffect, useState } from "react";
import { getProperties } from "../services/transactionApi";
import type { Property } from "../types/transaction";

export default function TransactionProperties({ transactionId }: { transactionId: number }) {
  const [properties, setProperties] = useState<Property[] | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const data = await getProperties(transactionId);
        // normalize: ensure array
        setProperties(data ?? []);
      } catch (err) {
        console.error("Failed to fetch properties:", err);
        setProperties([]);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [transactionId]);

  if (loading) {
    return <div className="p-6">Loading properties...</div>;
  }

  if (!properties || properties.length === 0) {
    return (
      <div className="mt-6 bg-white rounded-lg shadow-sm p-6 text-center text-gray-500">
        <i className="pi pi-info-circle text-3xl mb-2"></i>
        <p>No properties available for this transaction.</p>
      </div>
    );
  }

  // dynamically extract headers from first record
  const headers = Object.keys(properties[0] ?? {});

  return (
    <div className="mt-6 bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold mb-4">
        Transaction Properties ({properties.length})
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
            {properties.map((p, idx) => (
              <tr key={p.id ?? idx} className="hover:bg-gray-50">
                <td className="px-4 py-2 border-b">{idx + 1}</td>
                {headers.map((h) => (
                  <td key={h} className="px-4 py-2 border-b">
                    {(p as any)[h] ?? "-"}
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
