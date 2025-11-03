import { useState } from 'react';
import type { Transaction } from '../types/transaction';

interface TransactionOverviewProps {
  transaction: Transaction;
  onStatusUpdate?: (transactionId: number, statusType: 'debit' | 'credit', newStatus: 'SUCCESS' | 'FAILED') => void;
}

const TransactionOverview: React.FC<TransactionOverviewProps> = ({ transaction, onStatusUpdate }) => {
  const [isUpdating, setIsUpdating] = useState<'debit' | 'credit' | null>(null);

  const formatCurrency = (amount: number | null): string => {
    if (amount === null || amount === undefined) return '—';
    return `Rs. ${amount.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const getStatusColor = (status: string): string => {
    switch (status?.toUpperCase()) {
      case 'SUCCESS':
        return 'bg-green-100 text-green-700';
      case 'FAILED':
        return 'bg-red-100 text-red-700';
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const handleStatusUpdate = async (statusType: 'debit' | 'credit', newStatus: 'SUCCESS' | 'FAILED') => {
    if (onStatusUpdate) {
      setIsUpdating(statusType);
      try {
        await onStatusUpdate(transaction.transactionId, statusType, newStatus);
      } finally {
        setIsUpdating(null);
      }
    }
  };

  const isPending = (status: string | null) => {
    return !status || status?.toUpperCase() === 'PENDING';
  };

  return (
    <div className="bg-gray-50">
      <div className="bg-white rounded-lg ">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6 pb-6 border-b">
          {/* Transaction Information */}
          <div className="bg-gray-50 rounded-lg p-5">
            <h2 className="text-lg font-semibold mb-4 text-slate-900">Transaction Information</h2>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-slate-600">Transaction ID</label>
                <p className="font-mono text-sm text-slate-900">{transaction.transactionId || '—'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Member Transaction ID</label>
                <p className="font-mono text-sm text-slate-900">{transaction.memberTransactionId || '-'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Network Reference ID</label>
                <p className="font-mono text-sm text-slate-900">{transaction.networkReferenceId || '-'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Session ID</label>
                <p className="font-mono text-sm text-slate-900">{transaction.sessionId || '-'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Client Name</label>
                <p className="font-semibold text-slate-900">{transaction.memberName || '-'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Transaction Date</label>
                <p className="text-sm text-slate-900">
                  {formatDate(transaction.transactionDate || transaction.createdDate)}
                </p>
              </div>
            </div>
          </div>

          {/* Debtor Information */}
          <div className="bg-gray-50 rounded-lg p-5">
            <h2 className="text-lg font-semibold mb-4 text-slate-900">Debtor Information</h2>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-slate-600">Bank Name</label>
                <p className="font-medium text-slate-900">{transaction.debtorBankName || '-'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Account Number</label>
                <p className="font-mono text-sm text-slate-900">{transaction.debitBankAccountNumber || '-'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Account Name</label>
                <p className="font-medium text-slate-900">{transaction.debtorAccountName || '-'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Debit Status</label>
                <div className="mt-2">
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction.debitStatus ?? 'PENDING')}`}>
                    {transaction.debitStatus ?? 'PENDING'}
                  </span>
                </div>
              </div>

              {/* Debit Status Update Card */}
              {isPending(transaction.debitStatus) && (
                <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-start gap-2 mb-3">
                    <svg className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-yellow-800">Update Debit Status</h4>
                      <p className="text-xs text-yellow-700 mt-1">
                        The debit status is pending. Please manually update the status.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleStatusUpdate('debit', 'FAILED')}
                      disabled={isUpdating === 'debit'}
                      className="flex-1 px-3 py-2 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isUpdating === 'debit' ? 'Updating...' : 'Mark as Failed'}
                    </button>
                    <button
                      onClick={() => handleStatusUpdate('debit', 'SUCCESS')}
                      disabled={isUpdating === 'debit'}
                      className="flex-1 px-3 py-2 bg-green-500 hover:bg-green-600 text-white text-sm font-medium rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isUpdating === 'debit' ? 'Updating...' : 'Mark as Success'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Creditor Information */}
          <div className="bg-gray-50 rounded-lg p-5">
            <h2 className="text-lg font-semibold mb-4 text-slate-900">Creditor Information</h2>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-slate-600">Bank Name</label>
                <p className="font-medium text-slate-900">{transaction.creditorBankName || '-'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Account Number</label>
                <p className="font-mono text-sm text-slate-900">{transaction.creditBankAccountNumber || '-'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Account Name</label>
                <p className="font-medium text-slate-900">{transaction.creditorAccountName || '-'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Credit Status</label>
                <div className="mt-2">
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction.creditStatus ?? 'PENDING')}`}>
                    {transaction.creditStatus ?? 'PENDING'}
                  </span>
                </div>
              </div>

              {/* Credit Status Update Card */}
              {isPending(transaction.creditStatus) && (
                <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-start gap-2 mb-3">
                    <svg className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-yellow-800">Update Credit Status</h4>
                      <p className="text-xs text-yellow-700 mt-1">
                        The credit status is pending. Please manually update the status.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleStatusUpdate('credit', 'FAILED')}
                      disabled={isUpdating === 'credit'}
                      className="flex-1 px-3 py-2 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isUpdating === 'credit' ? 'Updating...' : 'Mark as Failed'}
                    </button>
                    <button
                      onClick={() => handleStatusUpdate('credit', 'SUCCESS')}
                      disabled={isUpdating === 'credit'}
                      className="flex-1 px-3 py-2 bg-green-500 hover:bg-green-600 text-white text-sm font-medium rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isUpdating === 'credit' ? 'Updating...' : 'Mark as Success'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Amount Details */}
        <div className="mb-6 pb-6 border-b">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Amount Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
              <label className="text-sm font-medium text-slate-600">Transaction Amount</label >
              <div className="text-xl font-bold text-blue-600">{formatCurrency(transaction.amount)}</div>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <label className="text-sm font-medium text-slate-600">Charge Amount</label >
              <div className="text-xl font-bold text-gray-900">{formatCurrency(transaction.chargeAmount)}</div>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <label className="text-sm font-medium text-slate-600">Tax Amount</label >
              <div className="text-xl font-bold text-gray-900">{formatCurrency(transaction.taxAmount)}</div>
            </div>
            <div className="bg-green-50 border border-green-100 rounded-lg p-4">
              <label className="text-sm font-medium text-slate-600">Total Amount</label >
              <div className="text-xl font-bold text-green-700">
                {formatCurrency(
                  (transaction.amount ?? 0) +
                  (transaction.chargeAmount ?? 0) +
                  (transaction.taxAmount ?? 0)
                )}
              </div>
            </div>
          </div>
        </div>

        {/* CBS Response Messages */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">CBS Response Messages</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-slate-600">Source CBS Message (Debit)</label>
              <div className="mt-1 p-3 bg-slate-50 rounded-lg border">
                <p className="text-sm text-slate-700 font-mono whitespace-pre-wrap">
                  {transaction.sourceMessage || 'No message received yet'}
                </p>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600">Destination CBS Message (Credit)</label>
              <div className="mt-1 p-3 bg-slate-50 rounded-lg border">
                <p className="text-sm text-slate-700 font-mono whitespace-pre-wrap">
                  {transaction.destinationMessage || 'No message received yet'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer with Overall Status */}
        <div className='mt-6 pt-6 border-t border-slate-200'>
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-slate-600">Overall Transaction Status</label>
              <div className='mt-1'>
                <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-medium ${getStatusColor(transaction.overallStatus)}`}>
                {transaction.overallStatus}
              </span>
              </div>
            </div>
             <div className="text-right">
              <label className="text-sm font-medium text-slate-600">Currency</label>
              <p className="font-semibold text-slate-900">{transaction.currency || 'NPR'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionOverview;