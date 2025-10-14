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
            <h2 className="text-sm font-semibold mb-4 text-gray-800">Transaction Information</h2>
            <div className="space-y-3">
              <div>
                <div className="text-xs text-gray-500 mb-1">Transaction ID</div>
                <div className="text-sm font-medium text-gray-900">{transaction.transactionId}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Member Transaction ID</div>
                <div className="text-sm font-medium text-gray-900">{transaction.memberTransactionId ?? '—'}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Network Reference ID</div>
                <div className="text-sm font-medium text-gray-900">{transaction.networkReferenceId ?? '—'}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Session ID</div>
                <div className="text-sm font-medium text-gray-900">{transaction.sessionId}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Client Name</div>
                <div className="text-sm font-medium text-gray-900">{transaction.memberName ?? '—'}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Transaction Date</div>
                <div className="text-sm font-medium text-gray-900">{formatDate(transaction.transactionDate)}</div>
              </div>
            </div>
          </div>

          {/* Debtor Information */}
          <div className="bg-gray-50 rounded-lg p-5">
            <h2 className="text-sm font-semibold mb-4 text-gray-800">Debtor Information</h2>
            <div className="space-y-3">
              <div>
                <div className="text-xs text-gray-500 mb-1">Bank Name</div>
                <div className="text-sm font-medium text-gray-900">{transaction.debtorBankName}</div>
                <div className="text-xs text-gray-500">({transaction.debtorBankCode})</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Account Number</div>
                <div className="text-sm font-medium text-gray-900">{transaction.debitBankAccountNumber}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Account Name</div>
                <div className="text-sm font-medium text-gray-900">{transaction.debitAccountName ?? '—'}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Debit Status</div>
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
            <h2 className="text-sm font-semibold mb-4 text-gray-800">Creditor Information</h2>
            <div className="space-y-3">
              <div>
                <div className="text-xs text-gray-500 mb-1">Bank Name</div>
                <div className="text-sm font-medium text-gray-900">{transaction.creditorBankName}</div>
                <div className="text-xs text-gray-500">({transaction.creditorBankCode})</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Account Number</div>
                <div className="text-sm font-medium text-gray-900">{transaction.creditBankAccountNumber}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Account Name</div>
                <div className="text-sm font-medium text-gray-900">{transaction.creditAccountName ?? '—'}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Credit Status</div>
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
          <h2 className="text-sm font-semibold mb-4 text-gray-800">Amount Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
              <div className="text-xs text-gray-600 mb-2">Transaction Amount</div>
              <div className="text-xl font-bold text-blue-600">{formatCurrency(transaction.transactionAmount)}</div>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="text-xs text-gray-600 mb-2">Charge Amount</div>
              <div className="text-xl font-bold text-gray-900">{formatCurrency(transaction.chargeAmount)}</div>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="text-xs text-gray-600 mb-2">Fee Amount</div>
              <div className="text-xl font-bold text-gray-900">{formatCurrency(transaction.feeAmount)}</div>
            </div>
            <div className="bg-green-50 border border-green-100 rounded-lg p-4">
              <div className="text-xs text-gray-600 mb-2">Total Amount</div>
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
          <h2 className="text-sm font-semibold mb-4 text-gray-800">CBS Response Messages</h2>
          <div className="space-y-4">
            <div>
              <div className="text-xs text-gray-600 mb-2">Source CBS Message (Debit)</div>
              <div className="bg-gray-900 text-green-400 font-mono text-xs p-4 rounded-md overflow-x-auto">
                {transaction.sourceCbsMessage || 'No message received yet'}
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-600 mb-2">Destination CBS Message (Credit)</div>
              <div className="bg-gray-900 text-green-400 font-mono text-xs p-4 rounded-md overflow-x-auto">
                {transaction.destinationCbsMessage || 'No message received yet'}
              </div>
            </div>
          </div>
        </div>

        {/* Footer with Overall Status */}
        <div className="flex justify-between items-center pt-4 border-t bg-gray-50 rounded-b-lg px-6 py-4">
          <div>
            <div className="text-xs text-gray-600 mb-2">Overall Payment Status</div>
            <span className={`inline-block px-4 py-1.5 rounded text-sm font-medium ${getStatusColor(transaction.paymentStatus)}`}>
              {transaction.paymentStatus}
            </span>
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-600 mb-2">Currency</div>
            <div className="text-lg font-bold text-gray-900">{transaction.currency}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionOverview;