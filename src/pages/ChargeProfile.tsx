import { OverlayPanel } from "primereact/overlaypanel";
import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import Button from "../components/Button";
import ChargeFilter from "../components/ChargeFilter";
import EmptyState from "../components/EmptyState";
import Loader from "../components/Loader";
import Pagination from "../components/Pagination";
import { filterChargeProfiles, getChargeProfiles } from "../services/chargeApi";
import type { ChargeProfile } from "../types/charge";
import type { FilterCharge } from "../types/FilterCharge";

const statusClasses: Record<string, string> = {
  ACTIVE: "bg-green-100 text-green-700",
  INACTIVE: "bg-red-100 text-red-700",
};

export default function ChargeProfileList() {
  const op = useRef<OverlayPanel>(null);
  const [charges, setCharges] = useState<ChargeProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedChargeCode, setSelectedChargeCode] = useState<string | null>(null);
  const [active, setActive] = useState(false);
  const [currentFilters, setCurrentFilters] = useState<Partial<FilterCharge>>({});

  useEffect(() => {
    fetchCharges();
  }, []);

  async function fetchCharges() {
    try {
      setLoading(true);
      setError(false);
      const res = await getChargeProfiles();
      setCharges(res.data);
    } catch (err) {
      console.error("Failed to fetch charges:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  const handleApplyFilters = async (filters: FilterCharge) => {
    try {
      setLoading(true);
      setError(false);
      const res = await filterChargeProfiles(filters);
      setCharges(res.data);
      setCurrentFilters(filters);
      setActive(false);
    } catch (err) {
      console.error("Failed to filter charges:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  // const handleClearFilters = async () => {
  //   await fetchCharges();
  //   setActive(false);
  // };
  const handleClearFilters = async () => {
    try {
      setLoading(true);
      setError(false);
      const res = await getChargeProfiles();
      setCharges(res.data);
      setCurrentFilters({});
      setActive(false);
    } catch (err) {
      console.error("Failed to reset charges:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  //  Empty / Error State
  if (error) {
    return (
      <div className="p-6">
        <EmptyState
          type="error"
          context="charge-profile"
          onAction={fetchCharges}
        />
      </div>
    );
  }

  return (
    <div className="py-4 px-2 space-y-6">
      {/* Filter Button */}
      <div className="flex justify-between gap-3 items-center">
        <h1 className="text-3xl font-bold text-slate-900">Charge Profiles</h1>
        <Button
          icon={<i className={`pi pi-filter text-base ${active ? "text-primary-blue" : "text-black"}`} />}
          onClick={() => setActive(!active)}
          variant="text"
          className={`${active ? "text-primary-blue" : "text-black"}`}
        >
          Filter
        </Button>
      </div>

      {/* Filter Form */}
      {active && (
        <ChargeFilter
          onApply={handleApplyFilters}
          onClear={handleClearFilters}
          onClose={() => setActive(false)}
          defaultValues={currentFilters}
        />
      )}

      {/* Paginated Table */}
      <Pagination data={charges} initialPageSize={10}>
        {(pagedCharges, startIdx) => (
          <div className="relative mt-5 max-h-[400px] overflow-y-auto">
            <table className="min-w-full border bg-white border-gray-200 shadow-sm rounded-lg border-separate border-spacing-0">
              <thead className="text-gray-700 uppercase text-sm whitespace-nowrap">
                <tr>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">S.N.</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Charge Code</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Charge Name</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Description</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Type</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Currency</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Status</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Created Date</th>
                  <th className="px-4 py-2 sticky right-0 top-0 bg-gray-200 z-40 w-[160px]">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="text-gray-600 text-sm">
                {pagedCharges.length === 0 ? (
                  <tr>
                    <td
                      colSpan={9}
                      className="text-center py-10 text-gray-500 italic border-b border-gray-200"
                    >
                      No charge profiles found for your filter.
                    </td>
                  </tr>
                ) : (
                  pagedCharges.map((charge, i) => (
                    <tr key={charge.chargeCode} className="hover:bg-gray-50">
                      <td className="px-4 py-2 border-b border-gray-200 text-center">
                        {startIdx + i + 1}
                      </td>
                      <td className="px-4 py-2 border-b border-gray-200">
                        {charge.chargeCode}
                      </td>
                      <td className="px-4 py-2 border-b border-gray-200">
                        {charge.chargeName}
                      </td>
                      <td className="px-4 py-2 border-b border-gray-200">
                        {charge.chargeDescription}
                      </td>
                      <td className="px-4 py-2 border-b border-gray-200">
                        {charge.chargeType}
                      </td>
                      <td className="px-4 py-2 border-b border-gray-200">
                        {charge.currency}
                      </td>
                      <td className="px-4 py-2 border-b border-gray-200 text-center">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-semibold ${statusClasses[charge.status]}`}
                        >
                          {charge.status}
                        </span>
                      </td>
                      <td className="px-4 py-2 border-b border-gray-200">
                        {charge.createdDate}
                      </td>
                      <td className="px-4 py-2 border-b border-gray-200 text-center sticky right-0 z-20 bg-white">
                        <button
                          aria-label="More options"
                          onClick={(e) => {
                            setSelectedChargeCode(charge.chargeCode);
                            op.current?.toggle(e);
                          }}
                          className="p-1 hover:bg-gray-100 rounded"
                        >
                          <i className="pi pi-ellipsis-v text-[15px] text-gray-800"></i>
                        </button>
                        <OverlayPanel
                          ref={op}
                          showCloseIcon={false}
                          dismissable
                          className="p-0"
                        >
                          {selectedChargeCode && (
                            // <button
                            //   onClick={() => op.current?.hide()}
                            //   className="block w-28 text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            // >
                            //   View Detail
                            // </button>
                            <NavLink
                              to={`/charge/${selectedChargeCode}`}
                              onClick={() => op.current?.hide()}
                              className="block w-28 text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                              View Detail
                            </NavLink>

                          )}
                        </OverlayPanel>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </Pagination>
    </div>
  );
}
