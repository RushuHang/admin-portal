import { OverlayPanel } from "primereact/overlaypanel";
import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import BankFilter from "../components/BankFilter";
import Pagination from "../components/Pagination";
import { filterBanks, getBanks } from "../services/bankApi";
import type { Bank } from "../types/bank";
import type { FilterBank } from "../types/FilterBank";

const statusClasses: Record<string, string> = {
  ACTIVE: "bg-green-100 text-green-700",
  INACTIVE: "bg-red-100 text-red-700",
};

export default function BankDetail() {
  const op = useRef<OverlayPanel>(null);
  const [banks, setBanks] = useState<Bank[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBankCode, setSelectedBankCode] = useState<string | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    async function fetchBanks() {
      try {
        const res = await getBanks();
        setBanks(res.data);
      } catch (err) {
        console.error("Failed to fetch banks:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchBanks();
  }, []);

  const normalizeFilters = (filters: FilterBank): FilterBank => {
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

  const handleApplyFilters = async (filters: FilterBank) => {
    try {
      setLoading(true);
      const normalized = normalizeFilters(filters);
      const res = await filterBanks(normalized);
      setBanks(res.data);
    } catch (err) {
      console.error("Failed to filter banks:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleClearFilters = async () => {
    try {
      setLoading(true);
      const res = await getBanks();
      setBanks(res.data);
    } catch (err) {
      console.error("Failed to reset banks:", err);
    } finally {
      setLoading(false);
    }
  };


  const yesNo = (val: boolean) => (val ? "Yes" : "No");

  if (loading) {
    return <div className="p-6 text-gray-600">Loading banks...</div>;
  }

  return (
    <div className="p-6">
      <div className="flex justify-end gap-3 items-center">
        <span className="text-gray-700 font-sans font-semibold text-lg tracking-wide">
          Filter
        </span>
        <button
          type="button"
          aria-label={active ? "Deactivate filter" : "Activate filter"}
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
      {active && (
        <BankFilter
          onApply={handleApplyFilters}
          onClear={handleClearFilters}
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
                {pagedBanks.map((bank, i) => (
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
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Pagination>
    </div>
  );
}
