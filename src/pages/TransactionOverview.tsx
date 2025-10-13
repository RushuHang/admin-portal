import { Loader } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import type { TransactionData } from '../types/transaction';

const dummyData: TransactionData = {
  transactionInfo: {
    transactionId: 'TXN2025010815',
    memberTransactionId: 'MG2025010815',
    networkReferenceId: 'NRF2025010815',
    sessionId: 'SES2025010815',
    clientName: 'MoneyGram Nepal',
    transactionDate: 'Jan 24, 2025 at 16:27:15',
  },
  debtorInfo: {
    bankName: 'Siddhartha Bank',
    accountNumber: '32189845678980123',
    accountName: 'Gopal Krishna Acharya',
    debitStatus: 'Success',
  },
  creditorInfo: {
    bankName: 'Laxmi Bank',
    accountNumber: '87654312345678980',
    accountName: 'Sangita Kumari Maharjan',
    creditStatus: 'Success',
  },
  amountDetails: {
    transactionAmount: 38000,
    chargeAmount: 130,
    taxAmount: 17,
    totalAmount: 38147,
  },
  cbsMessages: {
    debit: 'DEBIT SUCCESS | REF: SBL2025010815 | BALANCE: 262000.00 | TIME: 10:42:15',
    credit: 'CREDIT SUCCESS | REF: LXB2025010815 | BALANCE: 92000.00 | TIME: 10:42:17',
  },
  overallStatus: 'Success',
  currency: 'NPR',
};

const TransactionOverview: React.FC = () => {
  const [data, setData] = useState<TransactionData>(dummyData);
  const [loading, setLoading] = useState(false);

  // This useEffect simulates an API call
  useEffect(() => {
    fetchTransactionData();
  }, []);

  // Function to fetch data from API (currently using dummy data)
  const fetchTransactionData = async () => {
    setLoading(true);
    try {
      // TODO: Replace with actual API call
      // const response = await fetch('/api/transaction/TXN2025010815');
      // const data = await response.json();
      // setData(data);
      
      // Simulating API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      setData(dummyData);
    } catch (error) {
      console.error('Error fetching transaction data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number): string => {
    return `Rs. ${amount.toLocaleString()}`;
  };

  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'Success':
        return 'bg-green-100 text-green-700';
      case 'Failed':
        return 'bg-red-100 text-red-700';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) {
    return (
      <Loader/>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 ">
      <div className="bg-white rounded-b-lg shadow-sm p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8 pb-8 border-b">
          <div className="bg-gray-50 rounded-lg p-6">
            <h2 className="text-base font-semibold mb-6 text-gray-800">Transaction Information</h2>
            <div className="space-y-4">
              <div>
                <div className="text-xs text-gray-500 mb-1">Transaction ID</div>
                <div className="text-sm font-medium text-gray-900">{data.transactionInfo.transactionId}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Member Transaction ID</div>
                <div className="text-sm font-medium text-gray-900">{data.transactionInfo.memberTransactionId}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Network Reference ID</div>
                <div className="text-sm font-medium text-gray-900">{data.transactionInfo.networkReferenceId}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Session ID</div>
                <div className="text-sm font-medium text-gray-900">{data.transactionInfo.sessionId}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Client Name</div>
                <div className="text-sm font-medium text-gray-900">{data.transactionInfo.clientName}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Transaction Date</div>
                <div className="text-sm font-medium text-gray-900">{data.transactionInfo.transactionDate}</div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <h2 className="text-base font-semibold mb-6 text-gray-800">Debtor Information</h2>
            <div className="space-y-4">
              <div>
                <div className="text-xs text-gray-500 mb-1">Bank Name</div>
                <div className="text-sm font-medium text-gray-900">{data.debtorInfo.bankName}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Account Number</div>
                <div className="text-sm font-medium text-gray-900">{data.debtorInfo.accountNumber}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Account Name</div>
                <div className="text-sm font-medium text-gray-900">{data.debtorInfo.accountName}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Debit Status</div>
                <div className="mt-2">
                  <span className={`inline-block px-3 py-1 rounded text-xs font-medium ${getStatusColor(data.debtorInfo.debitStatus)}`}>
                    {data.debtorInfo.debitStatus}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <h2 className="text-base font-semibold mb-6 text-gray-800">Creditor Information</h2>
            <div className="space-y-4">
              <div>
                <div className="text-xs text-gray-500 mb-1">Bank Name</div>
                <div className="text-sm font-medium text-gray-900">{data.creditorInfo.bankName}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Account Number</div>
                <div className="text-sm font-medium text-gray-900">{data.creditorInfo.accountNumber}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Account Name</div>
                <div className="text-sm font-medium text-gray-900">{data.creditorInfo.accountName}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Credit Status</div>
                <div className="mt-2">
                  <span className={`inline-block px-3 py-1 rounded text-xs font-medium ${getStatusColor(data.creditorInfo.creditStatus)}`}>
                    {data.creditorInfo.creditStatus}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-8 pb-8 border-b">
          <h2 className="text-base font-semibold mb-6 text-gray-800">Amount Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-5">
              <div className="text-xs text-gray-600 mb-2">Transaction Amount</div>
              <div className="text-2xl font-bold text-blue-600">{formatCurrency(data.amountDetails.transactionAmount)}</div>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <div className="text-xs text-gray-600 mb-2">Charge Amount</div>
              <div className="text-2xl font-bold text-gray-900">{formatCurrency(data.amountDetails.chargeAmount)}</div>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <div className="text-xs text-gray-600 mb-2">Tax Amount</div>
              <div className="text-2xl font-bold text-gray-900">{formatCurrency(data.amountDetails.taxAmount)}</div>
            </div>
            <div className="bg-green-50 border border-green-100 rounded-lg p-5">
              <div className="text-xs text-gray-600 mb-2">Total Amount</div>
              <div className="text-2xl font-bold text-green-700">{formatCurrency(data.amountDetails.totalAmount)}</div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-base font-semibold mb-6 text-gray-800">CBS Response Messages</h2>
          <div className="space-y-4">
            <div>
              <div className="text-xs text-gray-600 mb-2">Source CBS Message (Debit)</div>
              <div className="bg-gray-900 text-green-400 font-mono text-xs p-4 rounded-md overflow-x-auto">
                {data.cbsMessages.debit}
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-600 mb-2">Destination CBS Message (Credit)</div>
              <div className="bg-gray-900 text-green-400 font-mono text-xs p-4 rounded-md overflow-x-auto">
                {data.cbsMessages.credit}
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center pt-6 border-t bg-gray-50 -mx-8 -mb-8 px-8 py-6 rounded-b-lg">
          <div>
            <div className="text-xs text-gray-600 mb-2">Overall Transaction Status</div>
            <span className={`inline-block px-4 py-1.5 rounded text-sm font-medium ${getStatusColor(data.overallStatus)}`}>
              {data.overallStatus}
            </span>
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-600 mb-2">Currency</div>
            <div className="text-lg font-bold text-gray-900">{data.currency}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionOverview;