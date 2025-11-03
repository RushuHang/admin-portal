import { useState, useEffect } from "react";
import PageHeader from "../../components/PageHeader";
import SettlementDetailsFilter from "../../components/SettlementDetailsFilter";
import { useListSessionsMutation } from "../../app/services/sessionApi";

export default function SettlementDetails() {
  const [active, setActive] = useState(false);
  const [listSessions, { data, isLoading, isError, error }] =
    useListSessionsMutation();
  console.log(data);
  useEffect(() => {
    // call the API when component loads
    listSessions({ page: 1, limit: 10 }); // example body
  }, [listSessions]);
  if (isLoading) return <p>Loading sessions...</p>;
  if (isError)
    return <p>Error: {error?.data?.message || "Something went wrong"}</p>;
  return (
    <>
      <div className="py-4 px-2 space-y-6">
        <PageHeader
          title="Settlement Details"
          active={active}
          onToggleFilter={() => setActive(!active)}
        />
        {active && <SettlementDetailsFilter />}
        <table className="min-w-full border bg-white border-gray-200 shadow-sm rounded-lg border-separate border-spacing-0">
          <thead className="text-gray-700 uppercase text-sm">
            <tr>
              <th className="px-3 py-2 bg-gray-200 sticky top-0 z-10 text-center w-[50px]">
                S.N.
              </th>
              <th className="px-3 py-2 bg-gray-200 sticky top-0">Session ID</th>
              <th className="px-3 py-2 bg-gray-200 sticky top-0">Start Date</th>
              <th className="px-3 py-2 bg-gray-200 sticky top-0">End Date</th>
              <th className="px-3 py-2 bg-gray-200 sticky top-0">Status</th>
              <th className="px-3 py-2 bg-gray-200 sticky top-0">Action</th>
            </tr>
          </thead>
        </table>
      </div>
    </>
  );
}
