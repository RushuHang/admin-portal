import { OverlayPanel } from "primereact/overlaypanel";
import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import BankFilter from "../components/BankFilter";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import Loader from "../components/Loader";
import Pagination from "../components/Pagination";
import { filterBanks, getBanks } from "../services/bankApi";
import type { Bank } from "../types/bank";
import type { FilterBank } from "../types/FilterBank";

const statusClasses: Record<string, string> = {
  ACTIVE: "bg-green-100 text-green-700",
  INACTIVE: "bg-red-100 text-red-700",
};

const normalizeFilters = (filters: Partial<FilterBank>): Partial<FilterBank> => {
  return {
    ...filters,
    accountPaymentEnabled:
      filters.accountPaymentEnabled === undefined || filters.accountPaymentEnabled === ""
        ? undefined
        : filters.accountPaymentEnabled === "true" || filters.accountPaymentEnabled === true,
    mobilePaymentEnabled:
      filters.mobilePaymentEnabled === undefined || filters.mobilePaymentEnabled === ""
        ? undefined
        : filters.mobilePaymentEnabled === "true" || filters.mobilePaymentEnabled === true,
  };
};

// Remove empty fields before sending
function cleanFilters(filters: FilterBank): Partial<FilterBank> {
  return Object.fromEntries(
    Object.entries(filters).filter(([_, v]) => v !== "" && v !== undefined)
  );
}

export default function BankDetail() {
  const op = useRef<OverlayPanel>(null);
  const [banks, setBanks] = useState<Bank[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedBankCode, setSelectedBankCode] = useState<string | null>(null);
  const [active, setActive] = useState(false);
  const [currentFilters, setCurrentFilters] = useState<Partial<FilterBank>>({}); 

  useEffect(() => {
    fetchBanks();
  }, []); 

  async function fetchBanks() {
    try {
      setLoading(true);
      setError(false);
      const res = await getBanks();
      setBanks(res.data);
    } catch (err) {
      console.error("Failed to fetch banks:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  const handleApplyFilters = async (filters: FilterBank) => {
    try {
      setLoading(true);
      setError(false);

      const cleaned = cleanFilters(filters);
      const normalized = normalizeFilters(cleaned);

      const res = await filterBanks(normalized as FilterBank);
      setBanks(res.data);
      setCurrentFilters(filters); 
      setActive(false);
    } catch (err) {
      console.error("Failed to filter banks:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleClearFilters = async () => {
    try {
      setLoading(true);
      setError(false);
      const res = await getBanks();
      setBanks(res.data);
      setCurrentFilters({});
      setActive(false);
    } catch (err) {
      console.error("Failed to reset banks:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const yesNo = (val: boolean) => (val ? "Yes" : "No");

  if (loading) return <Loader />;

  // Empty / Error State
  if (error) {
    return (
      <div className="p-6">
        <EmptyState
          type="error"
          context="banks"
          onAction={fetchBanks}
        />
      </div>
    );
  }

  return (
    <div className="py-4 px-2 space-y-6">
       {/* Filter Toggle */}
       <div className="flex justify-between gap-3 items-center">
        <h1 className="text-3xl font-bold text-slate-900">Bank Details</h1>
        <Button
          icon={
            <i
              className={`pi pi-filter text-base ${
                active ? "text-primary-blue" : "text-black"
              }`}
            />
          }
          onClick={() => setActive(!active)}
          variant="text"
          className={active ? "text-primary-blue" : "text-black"}
        >
          Filter
        </Button>
      </div>

      {active && (
        <BankFilter onApply={handleApplyFilters} onClear={handleClearFilters} 
          onClose={() => setActive(false)} defaultValues={currentFilters}
        />
      )}

      <Pagination data={banks} initialPageSize={10}>
        {(pagedBanks, startIdx) => (
          <div className="relative mt-5 max-h-[400px] overflow-y-auto">
            <table className="min-w-full border bg-white border-gray-200 shadow-sm rounded-lg border-separate border-spacing-0">
              <thead className="text-gray-700 uppercase text-sm whitespace-nowrap">
                <tr>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0 z-10 text-center w-[50px]">S.N.</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Bank Code</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Bank Name</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Commission Account No.</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Default Branch Code</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Status</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Swift Code</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Payment Processor</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Account Payment Enabled</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Mobile Payment Enabled</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Account Validation URL</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Account Validation User</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Account Validation Password</th>
                  <th className="px-4 py-2 sticky right-0 top-0 bg-gray-200 z-40 w-[160px] min-w-[160px] shadow-[inset_8px_0_8px_-8px_rgba(0,0,0,0.1)]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm">
                {pagedBanks.length === 0 ? (
                  <tr>
                    <td
                      colSpan={14}
                      className="text-start px-120 py-10 text-gray-500 italic border-b border-gray-200"
                    >
                      No banks found for your filter.
                    </td>
                  </tr>
                ) : (
                  pagedBanks.map((bank, i) => (
                    <tr key={bank.id} className="hover:bg-gray-50">
                      <td className="px-4 py-2 border-b border-gray-200 text-center">{startIdx + i + 1}</td>
                      <td className="px-4 py-2 border-b border-gray-200 text-left">{bank.bankCode}</td>
                      <td className="px-4 py-2 border-b border-gray-200 whitespace-nowrap text-left">{bank.bankName}</td>
                      <td className="px-4 py-2 border-b border-gray-200 text-left">{bank.commissionAccountNumber}</td>
                      <td className="px-4 py-2 border-b border-gray-200 text-left">{bank.defaultBranchCode}</td>
                      <td className="px-4 py-2 border-b border-gray-200 text-center">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusClasses[bank.status]}`}>
                          {bank.status}
                        </span>
                      </td>
                      <td className="px-4 py-2 border-b border-gray-200 text-left">{bank.swiftCode}</td>
                      <td className="px-4 py-2 border-b border-gray-200 text-left">{bank.paymentProcessor}</td>
                      <td className="px-4 py-2 border-b border-gray-200 text-center">{yesNo(bank.accountPaymentEnabled)}</td>
                      <td className="px-4 py-2 border-b border-gray-200 text-center">{yesNo(bank.mobilePaymentEnabled)}</td>
                      <td className="px-4 py-2 border-b border-gray-200 whitespace-nowrap text-left">{bank.accountValidationUrl}</td>
                      <td className="px-4 py-2 border-b border-gray-200 text-left">{bank.accountValidationUsername}</td>
                      <td className="px-4 py-2 border-b border-gray-200 text-left">{bank.accountValidationPassword}</td>
                      <td className="px-4 py-2 border-b border-gray-200 text-center sticky right-0 z-20 w-[160px] min-w-[160px] bg-white">
                        <button
                          aria-label="More options"
                          onClick={(e) => {
                            setSelectedBankCode(bank.bankCode);
                            op.current?.toggle(e);
                          }}
                          className="p-1 hover:bg-gray-100 rounded"
                        >
                          <i className="pi pi-ellipsis-v text-[15px] text-gray-800"></i>
                        </button>

                        <OverlayPanel ref={op} showCloseIcon={false} dismissable className="p-0">
                          {selectedBankCode && (
                            <NavLink
                              to={`/banks/${selectedBankCode}`}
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
