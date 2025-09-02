
export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
  errorCode: string | null;
  total?: number;
}

export type PaymentStatus = "PENDING" | "SUCCESS" | "FAILED" | string;

export interface Transaction {
  transactionId: number;
  transactionDate: string;
  clientRequestUniqueId: string;

  creditBankAccountNumber: string;
  debitBankAccountNumber: string;

  currency: string;
  transactionAmount: number;
  feeAmount: number | null;

  customerRemarks: string | null;
  paymentStatus: PaymentStatus;

  sessionId: string | null;
  paymentProcessor: string | null;
  payerMobileNumber: string | null;
  paymentInstrumentType: string | null;

  creditorBankId: number;
  debtorBankId: number;

  memberName: string | null;
  memberCode: string | null;
  categoryName: string | null;
  categoryCode: string | null;
}


export type TransactionResponse = ApiEnvelope<Transaction[]>;

export type TransactionFilter = {
  // Dates (yyyy-mm-dd or ISO)
  fromTransactionDate?: string;
  toTransactionDate?: string;

  // Exact matches
  transactionId?: number;
  clientRequestUniqueId?: string;
  categoryName?: string;
  categoryCode?: string;
  currency?: string;
  paymentStatus?: PaymentStatus; 
  customerRemarks?: string;
  debtorBankId?: number;
  debitBankAccountNumber?: string;
  creditorBankId?: number;     
  creditBankAccountNumber?: string;
  memberName?: string;
  memberCode?: string;
  paymentProcessor?: string;
  payerMobileNumber?: string;
  paymentInstrumentType?: string;
  sessionId?: string;

  
  minAmount?: number;
  maxAmount?: number;
  minFee?: number;
  maxFee?: number;


  q?: string;
};
