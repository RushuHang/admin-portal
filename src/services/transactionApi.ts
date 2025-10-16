import type { AxiosError } from "axios";
import api from "../lib/api";
import type { FilterTransaction } from "../types/FilterTransaction";
import { toTxnQuery } from "../types/FilterTransaction";
import type { ApiEnvelope, Journal, Narration, Property, Transaction } from "../types/transaction";

// Get filtered transactions
export async function getTransactionsFilter(
  filters: FilterTransaction = {},
  page = 1,
  pageSize = 10
): Promise<Transaction[]> {
  const payload = toTxnQuery(filters);
  console.log("Sending filters:", payload);

  try {
    const res = await api.post<ApiEnvelope<Transaction[]>>(
      `/transaction?page=${page}&pageSize=${pageSize}`,
      payload
    );
    console.log("Filter Response:", res.data);
    return res.data.data;
  } catch (err: unknown) {
    const error = err as AxiosError<{ message?: string }>;
    console.error("API Error (filter):", error.response?.data?.message || error.message);
    throw error;
  }
}


// Get one transaction by ID
export async function getTransactionById(id: number): Promise<Transaction> {
  const res = await api.post<ApiEnvelope<Transaction>>(`/transaction/${id}`);
  return res.data.data;
}

// Get all transactions
// export async function getTransactions(): Promise<Transaction[]> {
//   const res = await api.post<ApiEnvelope<Transaction[]>>("/transaction");
//   return res.data.data;
// }
export async function getTransactions(page = 1, pageSize = 10): Promise<Transaction[]> {
  const res = await api.post<ApiEnvelope<Transaction[]>>(
    `/transaction?page=${page}&pageSize=${pageSize}`
  );
  return res.data.data;
}


//for Journals, Narrations and Properties
function removeFields<T, K extends keyof T>(obj: T, fields: K[]): Omit<T, K> {
  const copy = { ...obj };
  fields.forEach((field) => delete copy[field]);
  return copy;
}

export async function getNarrations(transactionId: number) {
  const res = await api.get<ApiEnvelope<Narration[]>>(`/transaction/${transactionId}/narrations`);
  const narrations = res.data.data ?? [];
  return narrations.map((item) => removeFields(item, ["id", "transactionEntryId"]));
}

export async function getProperties(transactionId: number) {
  const res = await api.get<ApiEnvelope<Property[]>>(`/transaction/${transactionId}/properties`);
  const properties = res.data.data ?? [];
  return properties.map((item) => removeFields(item, ["id", "transactionEntryId"]));
}
export async function getJournals(
  transactionId: number
): Promise<Array<Omit<Journal, "id" | "transactionEntryId">>> {
  const res = await api.get<ApiEnvelope<Journal[]>>(`/transaction/${transactionId}/journals`);

  // Ensure we always have an array
  const journals = res.data.data ?? [];

  // Remove 'id' and 'transactionEntryId'
  const cleanedData = journals.map((item) =>
    removeFields(item, ["id", "transactionEntryId"])
  );

  return cleanedData;
}
