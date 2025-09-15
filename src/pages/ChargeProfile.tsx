import { OverlayPanel } from "primereact/overlaypanel";
import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import ChargeFilter from "../components/ChargeFilter";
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
  const [selectedChargeCode, setSelectedChargeCode] = useState<string | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    fetchCharges();
  }, []);

  async function fetchCharges() {
    try {
      setLoading(true);
      const res = await getChargeProfiles();
      setCharges(res.data);
    } catch (err) {
      console.error("Failed to fetch charges:", err);
    } finally {
      setLoading(false);
    }
  }

  const handleApplyFilters = async (filters: FilterCharge) => {
    try {
      setLoading(true);
      const res = await filterChargeProfiles(filters);
      setCharges(res.data);
    } catch (err) {
      console.error("Failed to filter charges:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleClearFilters = async () => {
    await fetchCharges();
  };

  if (loading) {
    return <div className="p-6 text-gray-600">Loading charge profiles...</div>;
  }

  return (
    <div className="p-6">
      {/* Toggle filter UI */}
      <div className="flex justify-end gap-3 items-center">
        <span className="text-gray-700 font-sans font-semibold text-lg tracking-wide">
          Filter
        </span>
        <button
          type="button"
          onClick={() => setActive(!active)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
            active ? "bg-blue-600" : "bg-gray-300"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
              active ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </div>

      {/* Filter form */}
      {active && (
        <ChargeFilter onApply={handleApplyFilters} onClear={handleClearFilters} />
      )}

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
                {pagedCharges.map((charge, i) => (
                  <tr key={charge.chargeCode} className="hover:bg-gray-50">
                    <td className="px-4 py-2 border-b border-gray-200 text-center">
                      {startIdx + i + 1}
                    </td>
                    <td className="px-4 py-2 border-b border-gray-200">{charge.chargeCode}</td>
                    <td className="px-4 py-2 border-b border-gray-200">{charge.chargeName}</td>
                    <td className="px-4 py-2 border-b border-gray-200">{charge.chargeDescription}</td>
                    <td className="px-4 py-2 border-b border-gray-200">{charge.chargeType}</td>
                    <td className="px-4 py-2 border-b border-gray-200">{charge.currency}</td>
                    <td className="px-4 py-2 border-b border-gray-200 text-center">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          statusClasses[charge.status]
                        }`}
                      >
                        {charge.status}
                      </span>
                    </td>
                    <td className="px-4 py-2 border-b border-gray-200">{charge.createdDate}</td>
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
                      <OverlayPanel ref={op} showCloseIcon={false} dismissable className="p-0">
                        {selectedChargeCode && (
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
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Pagination>
    </div>
  );
}
