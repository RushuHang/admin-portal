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

  if (loading) return <div className="p-6">Loading properties...</div>;

  if (!properties || properties.length === 0) {
    return (
      // <div className="mt-6 bg-white rounded-lg shadow-sm p-6 text-center text-gray-500">
      //   <i className="pi pi-info-circle text-3xl mb-2"></i>
      //   <p>No properties available for this transaction.</p>
      // </div>
      null
    );
  }

  const headers = Object.keys(properties[0]) as (keyof Property)[];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mt-6">
      <div className="flex mb-4 items-center">
        <h2 className="text-xl font-semibold text-gray-900">
          Transaction Properties
        </h2>
        <span className="ml-2 bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
          {properties.length} properties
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
                  key={h as string}
                  className="px-6 py-3 text-left text-sm font-semibold text-gray-700 border-b border-gray-200 capitalize whitespace-nowrap"
                >
                  {String(h).replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase())}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {properties.map((p, idx) => (
              <tr key={p.id ?? idx} className="hover:bg-gray-50 transition">
                <td className="px-6 py-3 text-sm text-gray-700">{idx + 1}</td>
                {headers.map((h) => (
                  <td key={h as string} className="px-6 py-3 text-sm text-gray-700 whitespace-nowrap">
                    {p[h] ?? "-"}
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
