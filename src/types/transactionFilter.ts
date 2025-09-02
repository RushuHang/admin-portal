import type {PaymentStatus} from './transaction'


export type TransactionFilter = {
  // Dates (yyyy-mm-dd or ISO)
  fromDate?: string;
  toDate?: string;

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

  // Amounts
  transactionAmount?: number;
  feeAmount?: number;

  // Ranges
  minAmount?: number;
  maxAmount?: number;
  minFee?: number;
  maxFee?: number;

  // Free text
  q?: string;
};


export function compactParams(obj: Record<string, unknown>) {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v == null) continue;                    // null/undefined
    if (typeof v === "string") {
      const t = v.trim();
      if (t === "") continue;
      out[k] = t;
      continue;
    }
    if (typeof v === "number" && Number.isNaN(v)) continue; // skip NaN
    if (Array.isArray(v) && v.length === 0) continue;
    out[k] = v;
  }
  return out;
}



export function toTxnQuery(f:TransactionFilter){
  return compactParams(f);
}