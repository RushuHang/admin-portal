export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
  errorCode: string | null;
  total?: number;
}

export type PaymentStatus = "PENDING" | "SUCCESS" | "FAILED" | "REVERSED" | string;

export interface Transaction {
  transactionId: number;
  transactionDate: string;
  memberTransactionId: string;
  amount: number;
  creditorBankName: string;
  creditorBankCode: string | number;
  debtorBankName: string;
  debtorBankCode: string | number;
  chargeAmount: number;
  debitStatus:PaymentStatus;
  creditStatus:PaymentStatus;
  clientName: string | null;
  memberCode: string | null;
  overallStatus: PaymentStatus;
  // creditBankAccountNumber: string;
  // debitBankAccountNumber: string;
  currency: string;
  // feeAmount: number | null;
  // customerRemarks: string | null;
  // paymentStatus: PaymentStatus;
  // sessionId: string | null;
  // paymentProcessor: string | null;
  // payerMobileNumber: string | null;
  // paymentInstrumentType: string | null;
  // categoryName: string | null;
  // categoryCode: string | null;
  journal?: Journal[];
  narration?: Narration[];
  properties?: Property[];
}

export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
}

export interface Narration {
  id: number;
  transactionEntryId: number;
  feeNarration: string | null;
  fundFlow: string;
  narrationOne: string | null;
  narrationTwo: string | null;
  narrationThree: string | null;
  narrationFour: string | null;
  status: string;
}

export interface Property {
  id: number;
  transactionEntryId: number;
  propertyType: string;
  transactionKey: string;
  transactionValue: string;
  status: string;
}

export interface Journal {
  id: number;
  transactionEntryId: number;
  accountId:number | null;
  accountName:string | null;
  bankCode: string;
  branchCode: string;
  entryType: string;
  fundFlow: string | null;
  isoTxnId: string;
  narrationOne: string | null;
  narrationTwo: string | null;
  narrationThree: string | null;
  status: string;
}

 export interface TransactionData {
  transactionInfo: {
    transactionId: string;
    memberTransactionId: string;
    networkReferenceId: string;
    sessionId: string;
    clientName: string;
    transactionDate: string;
  };
  debtorInfo: {
    bankName: string;
    accountNumber: string;
    accountName: string;
    debitStatus: 'Success' | 'Failed' | 'Pending';
  };
  creditorInfo: {
    bankName: string;
    accountNumber: string;
    accountName: string;
    creditStatus: 'Success' | 'Failed' | 'Pending';
  };
  amountDetails: {
    transactionAmount: number;
    chargeAmount: number;
    taxAmount: number;
    totalAmount: number;
  };
  cbsMessages: {
    debit: string;
    credit: string;
  };
  overallStatus: 'Success' | 'Failed' | 'Pending';
  currency: string;
}


export type TransactionResponse = ApiEnvelope<Transaction[]>;

