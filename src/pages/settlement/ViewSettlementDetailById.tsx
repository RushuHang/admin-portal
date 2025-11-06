import { useParams } from "react-router-dom";
import { useGetSettlementByIdQuery } from "../../app/services/sessionApi";
import SmallDataTable from "../../components/SmallDataTable";

//Accept optional `id` prop; fallback to route param for compatibility
export default function ViewSettlementDetailById({
  id: propId,
}: {
  id?: string;
}) {
  const { id: routeId } = useParams();
  const id = propId ?? routeId ?? "";

  const { data, isLoading, error } = useGetSettlementByIdQuery(id, {
    skip: !id,
  });

  if (!id) return null;

  if (isLoading)
    return <p className="p-4 text-gray-600">Loading settlement details...</p>;

  if (error)
    return (
      <p className="p-4 text-red-600">Failed to load settlement details.</p>
    );

  const rows = Array.isArray(data?.data) ? data.data : [];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">
        Settlement Details — Session {id}
      </h1>

      {data?.message && (
        <p className="text-sm text-gray-500 italic">{data.message}</p>
      )}

      {rows.length > 0 ? (
        <SmallDataTable rows={rows} title="NCP Calculation Result" />
      ) : (
        <div className="bg-white border border-gray-200 rounded-lg p-6 text-gray-600">
          No settlement records found for this session.
        </div>
      )}
    </div>
  );
}
