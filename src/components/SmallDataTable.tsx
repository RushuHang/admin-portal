type Row = Record<string, unknown>;

export default function SmallDataTable({
  rows,
  title,
}: {
  rows: Row[];
  title?: string;
}) {
  if (!rows?.length) return null;

  const headers = Object.keys(rows[0]);
  const prettify = (k: string) =>
    k.replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase());

  return (
    //  remove max-w-6xl mx-auto → use w-full
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mt-6 w-full">
      {title && (
        <div className="flex mb-4 items-center">
          <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
          <span className="ml-2 bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
            {rows.length} records
          </span>
        </div>
      )}

      <div className="overflow-x-auto">
        {/*  make table take full width */}
        <table className="w-full border border-gray-200 rounded-lg">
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
                  {prettify(h)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {rows.map((row, idx) => (
              <tr key={idx} className="hover:bg-gray-50 transition">
                <td className="px-6 py-3 text-sm text-gray-700">{idx + 1}</td>
                {headers.map((h) => (
                  <td
                    key={h}
                    className="px-6 py-3 text-sm text-gray-700 whitespace-nowrap"
                  >
                    {String(row[h] ?? "-")}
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
