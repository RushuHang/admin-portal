export type FilterTransaction = {
  page?: number;
  pageSize?: number;
  dateRange?: string;
  fromDate?: string;
  toDate?: string;
  client?: string;
  transactionId?: number;
  clientRequestUniqueId?: string;
  networkReferenceId?: string;
  categoryName?: string;
  categoryCode?: string;
  currency?: string;
  paymentStatus?: "SUCCESS" | "PENDING" | "FAILED" | string;
  transactionStatus?:"ALL" | "PENDING" | "SUCCESS" | "FAILED" | "REVERSED";
  customerRemarks?: string;
  debtorBankName?: string;
  debtorBankCode?: number;
  debitBankAccountNumber?: string;
  creditorBankName?:string;
  creditorBankCode?: number;
  creditBankAccountNumber?: string;
  memberName?: string;
  memberCode?: string;
  paymentProcessor?: string;
  payerMobileNumber?: string;
  paymentInstrumentType?: string;
  sessionId?: string | number;
  status?: string;

  // Amounts
  transactionAmount?: number;
  feeAmount?: number;

  // Ranges
  minAmount?: number;
  maxAmount?: number;
  minFee?: number;
  maxFee?: number;
};


export function compactParams(obj: Record<string, unknown>) {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v == null) continue;      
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

export function toTxnQuery(f:FilterTransaction){
  return compactParams(f);
}

