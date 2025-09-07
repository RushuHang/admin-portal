import api from "../lib/api";
import type { FilterTransaction } from "../types/FilterTransaction";
import { toTxnQuery } from "../types/FilterTransaction";
import type { ApiEnvelope, Transaction } from "../types/transaction";

// Filter transactions
export async function getTransactionsFilter(filters: FilterTransaction = {}): Promise<Transaction[]> {
  const payload = toTxnQuery(filters);
  console.log("Sending filters:", payload);

  try {
    const res = await api.post<ApiEnvelope<Transaction[]>>("/transaction/filter", payload);
    console.log("✅ Filter Response:", res.data);
    return res.data.data; // always unwrap
  } catch (err: any) {
    console.error("❌ API Error (filter):", err.response?.data || err.message);
    throw err;
  }
}

// Get one transaction by ID
export async function getTransactionById(id: number): Promise<Transaction> {
  const res = await api.get<ApiEnvelope<Transaction>>(`/transaction/${id}`);
  return res.data.data;
}

// Get all transactions
export async function getTransactions(): Promise<Transaction[]> {
  const res = await api.get<ApiEnvelope<Transaction[]>>("/transaction");
  return res.data.data;
}
