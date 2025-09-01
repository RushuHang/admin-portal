// src/types/transaction.ts

export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
  errorCode: string | null;
  // some backends also send total; keep it optional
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
