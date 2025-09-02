import type {PaymentStatus} from './transaction'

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

function compactParams(obj: Record<string, unknown>) {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v === "" || v == null) continue;
    out[k] = v;
  }
  return out;
}


export function toTxnQuery(f:TransactionFilter){
  return compactParams(f);
}