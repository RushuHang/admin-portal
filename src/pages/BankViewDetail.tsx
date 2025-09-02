import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getBankByCode } from '../services/bankApi';
import type { Bank } from '../types/bank';

const statusClasses: Record<string, string> = {
  ACTIVE: "bg-green-100 text-green-700 border-green-200",
  INACTIVE: "bg-red-100 text-red-700 border-red-200",
};

const statusIcons: Record<string, React.ReactNode> = {
  ACTIVE: <i className="pi pi-check-circle text-green-600 text-base"></i>,
  INACTIVE: <i className="pi pi-times-circle text-red-600 text-base"></i>,
};

export default function BankViewDetail() {
  const { bankCode } = useParams<{ bankCode: string }>();
  const navigate = useNavigate();
  const [bank, setBank] = useState<Bank | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchBank() {
      if (!bankCode) {
        setError('Bank code not provided');
        setLoading(false);
        return;
      }

      try {
        const res = await getBankByCode(bankCode);
        if (res.data) {
          setBank(res.data);
        } else {
          setError('Bank not found');
        }
      } catch (err) {
        console.error('Failed to fetch bank:', err);
        setError('Failed to load bank details');
      } finally {
        setLoading(false);
      }
    }

    fetchBank();
  }, [bankCode]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
              <div className="space-y-3">
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !bank) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-blue-600 hover:text-blue-700 mb-6 transition-colors duration-200"
          >
            <i className="pi pi-arrow-left mr-2"></i>
            Back to Banks
          </button>
          
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <i className="pi pi-times-circle text-red-500 text-5xl mb-4"></i>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Bank Not Found</h1>
            <p className="text-gray-600 mb-6">
              {error || 'The requested bank could not be found.'}
            </p>
            <Link
              to="/banks"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
            >
              <i className="pi pi-eye mr-2"></i>
              View All Banks
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const InfoCard = ({ title, children, icon }: { title: string; children: React.ReactNode; icon: React.ReactNode }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center mb-4">
        <div className="p-2 bg-blue-100 rounded-lg mr-3">
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>
      {children}
    </div>
  );

  const InfoRow = ({ label, value, className = "" }: { label: string; value: string | React.ReactNode; className?: string }) => (
    <div className={`flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0 ${className}`}>
      <span className="text-sm font-medium text-gray-600">{label}:</span>
      <span className="text-sm text-gray-900 text-right">{value}</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className=" mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-blue-600 hover:text-blue-700 mb-4 transition-colors duration-200"
          >
            <i className="pi pi-arrow-left mr-2"></i>
            Back to Bank List
          </button>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{bank.bankName}</h1>
              <div className="flex items-center mt-2">
                <span className="text-lg text-gray-600 mr-4">Code: {bank.bankCode}</span>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${statusClasses[bank.status] || 'bg-gray-100 text-gray-700 border-gray-200'}`}>
                  {statusIcons[bank.status]}
                  <span className="ml-1">{bank.status}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Basic Information */}
          <InfoCard title="Basic Information" icon={<i className="pi pi-building text-blue-600"></i>}>
            <div className="space-y-1">
              <InfoRow label="Bank Name" value={bank.bankName} />
              <InfoRow label="Bank Code" value={bank.bankCode} />
              <InfoRow label="Swift Code" value={bank.swiftCode} />
              <InfoRow label="Default Branch Code" value={bank.defaultBranchCode} />
              <InfoRow 
                label="Status" 
                value={
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${statusClasses[bank.status] || 'bg-gray-100 text-gray-700'}`}>
                    {statusIcons[bank.status]}
                    <span className="ml-1">{bank.status}</span>
                  </span>
                } 
              />
            </div>
          </InfoCard>

          {/* Account Information */}
          <InfoCard title="Account Information" icon={<i className="pi pi-credit-card text-blue-600"></i>}>
            <div className="space-y-1">
              <InfoRow label="Commission Account Number" value={bank.commissionAccountNumber} />
              <InfoRow label="Payment Processor" value={bank.paymentProcessor} />
              <InfoRow 
                label="Account Payment Enabled" 
                value={
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    bank.accountPaymentEnabled ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {bank.accountPaymentEnabled ? <i className="pi pi-check-circle mr-1"></i> : <i className="pi pi-times-circle mr-1"></i>}
                    {bank.accountPaymentEnabled ? 'Yes' : 'No'}
                  </span>
                }
              />
              <InfoRow 
                label="Mobile Payment Enabled" 
                value={
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    bank.mobilePaymentEnabled ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {bank.mobilePaymentEnabled ? <i className="pi pi-mobile mr-1"></i> : <i className="pi pi-times-circle mr-1"></i>}
                    {bank.mobilePaymentEnabled ? 'Yes' : 'No'}
                  </span>
                }
              />
            </div>
          </InfoCard>

          {/* API Configuration */}
          <InfoCard title="API Configuration" icon={<i className="pi pi-globe text-blue-600"></i>}>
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
            </div>
          </InfoCard>

          {/* Security Information */}
          <InfoCard title="Security Information" icon={<i className="pi pi-shield text-blue-600"></i>}>
            <div className="space-y-1">
              <InfoRow 
                label="Validation Username" 
                value={
                  <div className="flex items-center">
                    <i className="pi pi-user text-gray-500 mr-2"></i>
                    <span className="font-mono text-sm">{bank.accountValidationUsername}</span>
                  </div>
                } 
              />
              <InfoRow 
                label="Validation Password" 
                value={
                  <div className="flex items-center">
                    <i className="pi pi-key text-gray-500 mr-2"></i>
                    <span className="font-mono text-sm">{bank.accountValidationPassword}</span>
                  </div>
                } 
              />
            </div>
          </InfoCard>
        </div>

        {/* Payment Features Summary */}
        <div className="mt-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <i className="pi pi-credit-card text-blue-600 mr-3"></i>
              Payment Features Summary
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className={`p-4 rounded-lg border-2 ${
                bank.accountPaymentEnabled ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-gray-50'
              }`}>
                <div className="flex items-center">
                  {bank.accountPaymentEnabled ? (
                    <i className="pi pi-check-circle text-green-600 mr-3"></i>
                  ) : (
                    <i className="pi pi-times-circle text-gray-400 mr-3"></i>
                  )}
                  <div>
                    <h4 className="font-medium text-gray-900">Account Payments</h4>
                    <p className="text-sm text-gray-600">
                      {bank.accountPaymentEnabled ? 'Enabled and ready to process' : 'Currently disabled'}
                    </p>
                  </div>
                </div>
              </div>

              <div className={`p-4 rounded-lg border-2 ${
                bank.mobilePaymentEnabled ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-gray-50'
              }`}>
                <div className="flex items-center">
                  {bank.mobilePaymentEnabled ? (
                    <i className="pi pi-mobile text-green-600 mr-3"></i>
                  ) : (
                    <i className="pi pi-times-circle text-gray-400 mr-3"></i>
                  )}
                  <div>
                    <h4 className="font-medium text-gray-900">Mobile Payments</h4>
                    <p className="text-sm text-gray-600">
                      {bank.mobilePaymentEnabled ? 'Enabled and ready to process' : 'Currently disabled'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex gap-4">
          <Link
            to="/banks"
            className="px-6 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors duration-200"
          >
            Back to List
          </Link>
          <button
            onClick={() => window.print()}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
          >
            <i className="pi pi-print mr-2"></i>
            Print Details
          </button>
        </div>
      </div>
    </div>
  );
}
