import { OverlayPanel } from "primereact/overlaypanel";
import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import Loader from "../components/Loader";
import MemberFilter from "../components/MemberFilter";
import Pagination from "../components/Pagination";
import { getMemberFilter, getMembers } from "../services/memberApi";
import type { Member } from "../types/member";

type MemberFilterValues = Partial<{
  memberName: string;
  memberCode: string;
  status: "ACTIVE" | "INACTIVE" | "";
  accountPaymentEnabled: boolean | "";
  mobilePaymentEnabled: boolean | "";
}>;

export default function MemberList() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMemberCode, setSelectedMemberCode] = useState<string | null>(null);
  const [active, setActive] = useState(false);
  const [error, setError] = useState(false);
  const [currentFilters, setCurrentFilters] = useState<MemberFilterValues>({});
  const op = useRef<OverlayPanel>(null);

  useEffect(() => {
    fetchMembers();
  }, []);

  async function fetchMembers() {
    try {
      setLoading(true);
      const data = await getMembers();
      setMembers(data);
      setError(false);
    } catch (err) {
      console.error("Failed to fetch members:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  const handleApplyFilters = async (filters: MemberFilterValues) => {
    try {
      setLoading(true);
      const data = await getMemberFilter(filters);
      setMembers(data);
      setCurrentFilters(filters); 
      setError(false);
      setActive(false);
    } catch (err) {
      console.error("Failed to filter members:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  // Clear filters
  const handleClearFilters = async () => {
    await fetchMembers();
    setCurrentFilters({}); 
    setActive(false);
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="p-6">
        <EmptyState
          type="error"
          context="member-list"
          onAction={fetchMembers}
        />
      </div>
    );
  }

  return (
    <div className="py-4 px-2 space-y-6">
      <div className="flex justify-between gap-3 items-center mb-3">
        <h1 className="text-3xl font-bold text-slate-900">Member List</h1>
        <Button
          icon={<i className={`pi pi-filter text-base ${active ? "text-primary-blue" : "text-black"}`} />}
          onClick={() => setActive(!active)}
          variant="text"
          className={`${active ? "text-primary-blue" : "text-black"}`}
        >
          Filter
        </Button>
      </div>

      {/* Member filter */}
       {active && (
        <MemberFilter 
          onApply={handleApplyFilters} 
          onClear={handleClearFilters}
          onClose={() => setActive(false)}
          defaultValues={currentFilters}
        />
      )}

      <Pagination data={members} initialPageSize={10}>
        {(pagedMembers, startIdx) => (
          <div className="relative mt-5 max-h-[500px] overflow-y-auto">
            <table className="min-w-full border bg-white border-gray-200 shadow-sm rounded-lg border-separate border-spacing-0">
              <thead className="text-gray-700 uppercase text-sm whitespace-nowrap">
                <tr>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0 text-center w-[50px]">S.N.</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Created Date</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Member Name</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Member Code</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Contact Number</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Address</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Status</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Charge Category</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Allowed Payment Category</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Allowed Payment Types</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Account Validation</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Fund Transfer</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Debit Bypass</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Two Step Payment</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Account Payment</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Mobile Payment</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Mask Validation</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Technical Member</th>
                  <th className="px-4 py-2 sticky right-0 top-0 bg-gray-200 w-[120px]">Actions</th>
                </tr>
              </thead>

              <tbody className="text-gray-600 text-sm">
                {pagedMembers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={19}
                      className="text-center py-10 text-gray-500 italic border-b border-gray-200"
                    >
                      No members found for your filter.
                    </td>
                  </tr>
                ) : (
                  pagedMembers.map((member, i) => (
                    <tr key={member.memberCode} className="hover:bg-gray-50">
                      <td className="px-4 py-2 border-b border-gray-200 text-center">{startIdx + i + 1}</td>
                      <td className="px-4 py-2 border-b border-gray-200 whitespace-nowrap">
                        {new Date(member.created).toLocaleString()}
                      </td>
                      <td className="px-4 py-2 border-b border-gray-200">{member.memberName}</td>
                      <td className="px-4 py-2 border-b border-gray-200">{member.memberCode}</td>
                      <td className="px-4 py-2 border-b border-gray-200">{member.memberContactNumber?.toString()}</td>
                      <td className="px-4 py-2 border-b border-gray-200">{member.memberAddress}</td>
                      <td className="px-4 py-2 border-b border-gray-200">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-semibold ${member.status === "ACTIVE" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                            }`}
                        >
                          {member.status}
                        </span>
                      </td>
                      <td className="px-4 py-2 border-b border-gray-200">{member.chargeCategory}</td>
                      <td className="px-4 py-2 border-b border-gray-200">{member.allowedPaymentCategory}</td>
                      <td className="px-4 py-2 border-b border-gray-200">{member.allowedPaymentTypes}</td>
                      <td className="px-4 py-2 border-b border-gray-200">{member.accountValidationEnabled ? "Yes" : "No"}</td>
                      <td className="px-4 py-2 border-b border-gray-200">{member.fundTransferEnabled ? "Yes" : "No"}</td>
                      <td className="px-4 py-2 border-b border-gray-200">{member.isDebitBypass ? "Yes" : "No"}</td>
                      <td className="px-4 py-2 border-b border-gray-200">{member.twoStepPaymentEnabled ? "Yes" : "No"}</td>
                      <td className="px-4 py-2 border-b border-gray-200">{member.isAccountPaymentEnabled ? "Yes" : "No"}</td>
                      <td className="px-4 py-2 border-b border-gray-200">{member.isMobilePaymentEnabled ? "Yes" : "No"}</td>
                      <td className="px-4 py-2 border-b border-gray-200">{member.maskValidationResponse}</td>
                      <td className="px-4 py-2 border-b border-gray-200">
                        {member.isTechnicalMember !== null ? (member.isTechnicalMember ? "Yes" : "No") : "—"}
                      </td>
                      <td className="px-4 py-2 border-b border-gray-200 text-center sticky right-0 bg-white">
                        <button
                          onClick={(e) => {
                            setSelectedMemberCode(member.memberCode);
                            op.current?.toggle(e);
                          }}
                          className="p-1 hover:bg-gray-100 rounded"
                        >
                          <i className="pi pi-ellipsis-v text-gray-800"></i>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            <OverlayPanel ref={op} showCloseIcon={false} dismissable className="p-0">
              {selectedMemberCode && (
                <NavLink
                  to={`/reports/transaction`}
                  onClick={() => op.current?.hide()}
                  className="block w-28 text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  View Transactions
                </NavLink>
              )}
            </OverlayPanel>
          </div>
        )}
      </Pagination>

    </div>
  );
}
