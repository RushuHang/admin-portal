import api from "../lib/api";
import type { FilterTransaction } from "../types/FilterTransaction";
import { toTxnQuery } from "../types/FilterTransaction";
import type { Transaction, TransactionResponse } from "../types/transaction";

export async function getTransactionsFilter(
  filters: FilterTransaction = {}
): Promise<Transaction[]> {
  const payload = toTxnQuery(filters);
  console.log("Sending filters:", payload);

  try {
    const res = await api.post<TransactionResponse>("/transaction/filter", payload);
    console.log("✅ Filter Response:", res.data);
    return res.data.data;
  } catch (err: any) {
    console.error(" API Error (filter):", err.response?.data || err.message);
    throw err;
  }
}

export async function getTransactionById(id: number): Promise<Transaction[]> {
  const res = await api.get<TransactionResponse>(`/transaction/${id}`);
  return res.data.data;
}

export async function getTransactions(): Promise<Transaction[]> {
  const res = await api.get<TransactionResponse>("/transaction");
  return res.data.data;
}
