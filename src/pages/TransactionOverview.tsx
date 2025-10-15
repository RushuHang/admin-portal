import React from 'react';
import type { Transaction } from '../types/transaction';

interface TransactionOverviewProps {
  transaction: Transaction;
}

const TransactionOverview: React.FC<TransactionOverviewProps> = ({ transaction }) => {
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
                <p className="font-semibold text-slate-900">{transaction.clientName || '-'}</p>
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
                <p className="font-mono text-sm text-slate-900">{transaction.debtorAccountNumber || '-'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Account Name</label>
                <p className="font-medium text-slate-900">{transaction.debtorAccountName || '-'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Debit Status</label>
                <div className="mt-2">
                  <span className={`inline-block px-3 py-1 rounded text-xs font-medium ${getStatusColor(transaction.debitStatus ?? 'PENDING')}`}>
                    {transaction.debitStatus ?? 'PENDING'}
                  </span>
                </div>
              </div>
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
                <p className="font-mono text-sm text-slate-900">{transaction.creditorAccountNumber || '-'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Account Name</label>
                <p className="font-medium text-slate-900">{transaction.creditorAccountName || '-'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Credit Status</label>
                <div className="mt-2">
                  <span className={`inline-block px-3 py-1 rounded text-xs font-medium ${getStatusColor(transaction.creditStatus ?? 'PENDING')}`}>
                    {transaction.creditStatus ?? 'PENDING'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Amount Details */}
        <div className="mb-6 pb-6 border-b">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Amount Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
              <label className="text-sm font-medium text-slate-600">Transaction Amount</label >
              <div className="text-xl font-bold text-blue-600">{formatCurrency(transaction.transactionAmount)}</div>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <label className="text-sm font-medium text-slate-600">Charge Amount</label >
              <div className="text-xl font-bold text-gray-900">{formatCurrency(transaction.chargeAmount)}</div>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <label className="text-sm font-medium text-slate-600">Fee Amount</label >
              <div className="text-xl font-bold text-gray-900">{formatCurrency(transaction.feeAmount)}</div>
            </div>
            <div className="bg-green-50 border border-green-100 rounded-lg p-4">
              <label className="text-sm font-medium text-slate-600">Total Amount</label >
              <div className="text-xl font-bold text-green-700">
                {formatCurrency(
                  (transaction.transactionAmount ?? 0) +
                  (transaction.chargeAmount ?? 0) +
                  (transaction.feeAmount ?? 0)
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
                  {transaction.sourceCbsMessage || 'No message received yet'}
                </p>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600">Destination CBS Message (Credit)</label>
              <div className="mt-1 p-3 bg-slate-50 rounded-lg border">
                <p className="text-sm text-slate-700 font-mono whitespace-pre-wrap">
                  {transaction.destinationCbsMessage || 'No message received yet'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer with Overall Status */}
        <div className='mt-6 pt-6 border-t border-slate-200'>
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-slate-600">Overall Payment Status</label>
              <div className='mt-1'>
                <span className={`inline-block px-4 py-1.5 rounded text-sm font-medium ${getStatusColor(transaction.paymentStatus)}`}>
                {transaction.paymentStatus}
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