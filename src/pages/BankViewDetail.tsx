import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { InfoCard, InfoRow } from "../components/Info";
import Loader from "../components/Loader";
import { getBankByCode } from "../services/bankApi";
import type { Bank } from "../types/bank";
import BankAccounts from "./BankAccounts";
import BankNarration from "./BankNarration";

const statusClasses: Record<string, string> = {
  ACTIVE: "bg-green-100 text-green-700 border-green-200",
  INACTIVE: "bg-red-100 text-red-700 border-red-200",
};

const statusIcons: Record<string, React.ReactNode> = {
  ACTIVE: <i className="pi pi-check-circle text-green-600 text-sm"></i>,
  INACTIVE: <i className="pi pi-times-circle text-red-600 text-sm"></i>,
};

export default function BankViewDetail() {
  const { bankCode } = useParams<{ bankCode: string }>();
  const navigate = useNavigate();
  const [bank, setBank] = useState<Bank | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // const [showAccounts, setShowAccounts] = useState(false);
  // const [showNarrations, setShowNarrations] = useState(false);
   const [activeSection, setActiveSection] = useState<"accounts" | "narrations" | null>(null);

  useEffect(() => {
    async function fetchBank() {
      if (!bankCode) {
        setError("Bank code not provided");
        setLoading(false);
        return;
      }

      try {
        const res = await getBankByCode(bankCode);
        if (res.data) {
          setBank(res.data);
        } else {
          setError("Bank not found");
        }
      } catch (err) {
        console.error("Failed to fetch bank:", err);
        setError("Failed to load bank details");
      } finally {
        setLoading(false);
      }
    }

    fetchBank();
  }, [bankCode]);

  if (loading) {
    return <Loader/>;
  }

  if (error || !bank) {
    return (
      <div className="p-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-blue-600 hover:text-blue-700 mb-6 transition-colors duration-200"
        >
          <i className="pi pi-arrow-left mr-2"></i>
          Back to Banks
        </button>
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <i className="pi pi-times-circle text-red-500 text-5xl mb-4"></i>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Bank Not Found
          </h1>
          <p className="text-gray-600 mb-6">
            {error || "The requested bank could not be found."}
          </p>
          <Link
            to="/config/bank-detail"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
          >
            <i className="pi pi-eye mr-2"></i>
            View All Banks
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-primary-blue hover:text-secondary mb-4 transition-colors duration-200"
          >
            <i className="pi pi-arrow-left mr-2"></i>
            Back to Bank List
          </button>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{bank.bankName}</h1>
              <div className="flex items-center mt-2">
                <span className="text-lg text-gray-600 mr-4">
                  Code: {bank.bankCode}
                </span>
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${
                    statusClasses[bank.status] ||
                    "bg-gray-100 text-gray-700 border-gray-200"
                  }`}
                >
                  {statusIcons[bank.status]}
                  <span className="ml-1">{bank.status}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Basic Information */}
          <InfoCard
            title="Basic Information"
            icon={<i className="pi pi-building text-blue-600"></i>}
          >
            <div className="space-y-1">
              <InfoRow label="Bank Name" value={bank.bankName} />
              <InfoRow label="Bank Code" value={bank.bankCode} />
              <InfoRow label="Swift Code" value={bank.swiftCode} />
              <InfoRow label="Default Branch Code" value={bank.defaultBranchCode} />
            </div>
          </InfoCard>

          {/* Account Information */}
          <InfoCard
            title="Account Information"
            icon={<i className="pi pi-credit-card text-blue-600"></i>}
          >
            <div className="space-y-1">
              <InfoRow
                label="Commission Account Number"
                value={bank.commissionAccountNumber}
              />
              <InfoRow label="Payment Processor" value={bank.paymentProcessor} />
              <InfoRow
                label="Account Payment Enabled"
                value={
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      bank.accountPaymentEnabled
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {bank.accountPaymentEnabled ? (
                      <i className="pi pi-check-circle mr-1"></i>
                    ) : (
                      <i className="pi pi-times-circle mr-1"></i>
                    )}
                    {bank.accountPaymentEnabled ? "Yes" : "No"}
                  </span>
                }
              />
              <InfoRow
                label="Mobile Payment Enabled"
                value={
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      bank.mobilePaymentEnabled
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {bank.mobilePaymentEnabled ? (
                      <i className="pi pi-mobile mr-1"></i>
                    ) : (
                      <i className="pi pi-times-circle mr-1"></i>
                    )}
                    {bank.mobilePaymentEnabled ? "Yes" : "No"}
                  </span>
                }
              />
            </div>
          </InfoCard>

          {/* Security Information */}
          <InfoCard
            title="Security Information"
            icon={<i className="pi pi-globe text-blue-600"></i>}
          >
            <div className="space-y-1">
              <InfoRow
                label="Validation URL"
                value={
                  <a
                    href={bank.accountValidationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 underline truncate max-w-[200px] block"
                  >
                    {bank.accountValidationUrl}
                  </a>
                }
              />
              <InfoRow
                label="Validation Username"
                value={
                  <div className="flex items-center">
                    <i className="pi pi-user text-gray-500 mr-2"></i>
                    <span className="font-mono text-sm">
                      {bank.accountValidationUsername}
                    </span>
                  </div>
                }
              />
              <InfoRow
                label="Validation Password"
                value={
                  <div className="flex items-center">
                    <i className="pi pi-key text-gray-500 mr-2"></i>
                    <span className="font-mono text-sm">
                      {bank.accountValidationPassword}
                    </span>
                  </div>
                }
              />
            </div>
          </InfoCard>
        </div>

        {/* Summary Cards */}
        <div className="mt-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Bank Accounts Summary */}
              <div
                onClick={() =>
                  setActiveSection(activeSection === "accounts" ? null : "accounts")
                }
                className="cursor-pointer p-4 rounded-lg border-2 border-blue-200 bg-blue-50 hover:bg-blue-100 transition-colors duration-200"
              >
                <div>
                  <h4 className="font-medium text-gray-900">Bank Accounts</h4>
                  <p className="text-sm text-gray-600">
                    {bank.accounts && bank.accounts.length > 0
                      ? `${bank.accounts.length} account(s) configured`
                      : "No accounts available"}
                  </p>
                </div>
              </div>

              {/* Narrations Summary */}
              <div
                onClick={() =>
                  setActiveSection(activeSection === "narrations" ? null : "narrations")
                }
                className="cursor-pointer p-4 rounded-lg border-2 border-blue-200 bg-blue-50 hover:bg-blue-100 transition-colors duration-200"
              >
                <div>
                  <h4 className="font-medium text-gray-900">Transaction Narrations</h4>
                  <p className="text-sm text-gray-600">
                    {bank.narrations && bank.narrations.length > 0
                      ? `${bank.narrations.length} narration(s) configured`
                      : "No narrations available"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bank Accounts List */}
         {activeSection === "accounts" && bank.accounts && bank.accounts.length > 0 && (
          <BankAccounts accounts={bank.accounts} />
        )}
        {/* Narrations List */}
        {activeSection === "narrations" && bank.narrations && bank.narrations.length > 0 && (
          <BankNarration narrations={bank.narrations} />
        )}
      </div>
    </div>
  );
}
