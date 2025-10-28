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
  createdDate:string;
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
  sourceMessage?: string | null;
  destinationMessage?: string | null;
  currency: string;
  sessionId: string;
  networkReferenceId:string;
  debitBankAccountNumber:number;
  debtorAccountName:string;
  creditBankAccountNumber:number;
  creditorAccountName:string;
  taxAmount:number | null;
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

export type TransactionResponse = ApiEnvelope<Transaction[]>;

