export type FilterTransaction = {
  page?: number;
  pageSize?: number;
  dateRange?: string;
  fromDate?: string;
  toDate?: string;
  client?: string;
  transactionId?: number;
  memberTransactionId?: string;
  networkReferenceId?: string;
  currency?: string;
  debtorBankName?: string;
  debtorBankCode?: number;
  debitBankAccountNumber?: string;
  creditorBankName?:string;
  creditorBankCode?: number;
  debtorAccountName?:string;
  creditorAccountName?:string;
  creditBankAccountNumber?: string;
  memberCode?: string;
  sessionId?: string | number;
  status?: string;
  debitStatus?:string | number;
  creditStatus?:string | number;
  clientName?: string;
  overallStatus?:"ALL" | "PENDING" | "SUCCESS" | "FAILED" | "REVERSED";
  amount?:number;
  // transactionStatus?: string;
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

