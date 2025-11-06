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
): Promise<{ items: Transaction[]; total: number }> {
  const payload = toTxnQuery(filters);
  try {
    const res = await api.post<ApiEnvelope<Transaction[]>>(
      `/smartpay/transaction?page=${page}&pageSize=${pageSize}`,
      payload
    );

    const transactions = res.data.data || [];

    // Try to get total from headers (common practice)
    const totalFromHeader = res.headers['x-total-count'] || res.headers['X-Total-Count'];
    let total = transactions.length;
    
    if (totalFromHeader) {
      total = parseInt(totalFromHeader, 10);
    } else {
      // If pageSize matches returned items, there might be more pages
      // We'll estimate by assuming more pages exist
      total = transactions.length === pageSize ? pageSize * 100 : transactions.length;
    }

    console.log('API Response:', { 
      itemsCount: transactions.length, 
      totalFromHeader, 
      calculatedTotal: total 
    });

    return {
      items: transactions,
      total: total,
    };
  } catch (err: unknown) {
    const error = err as AxiosError<{ message?: string }>;
    console.error("API Error (filter):", error.response?.data?.message || error.message);
    throw error;
  }
}

export async function getMemberNames(): Promise<string[]> {
  const res = await api.get<{ success: boolean; data: string[] }>(
    "/smartpay/member/names"
  );
  return res.data.data || [];
}

// Get one transaction by ID
export async function getTransactionById(id: number): Promise<Transaction> {
  const res = await api.post<ApiEnvelope<Transaction>>(`/smartpay/transaction/${id}`);
  return res.data.data;
}

// Get all transactions
export async function getTransactions(page = 1, pageSize = 100): Promise<Transaction[]> {
  const res = await api.post<ApiEnvelope<Transaction[]>>(
    `/smartpay/transaction?page=${page}&pageSize=${pageSize}`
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
  const res = await api.get<ApiEnvelope<Narration[]>>(`/smartpay/transaction/${transactionId}/narrations`);
  const narrations = res.data.data ?? [];
  return narrations.map((item) => removeFields(item, ["id", "transactionEntryId"]));
}

export async function getProperties(transactionId: number) {
  const res = await api.get<ApiEnvelope<Property[]>>(`/smartpay/transaction/${transactionId}/properties`);
  const properties = res.data.data ?? [];
  return properties.map((item) => removeFields(item, ["id", "transactionEntryId"]));
}
export async function getJournals(
  transactionId: number
): Promise<Array<Omit<Journal, "id" | "transactionEntryId">>> {
  const res = await api.get<ApiEnvelope<Journal[]>>(`/smartpay/transaction/${transactionId}/journals`);

  const journals = res.data.data ?? [];

  // Remove 'id' and 'transactionEntryId'
  const cleanedData = journals.map((item) =>
    removeFields(item, ["id", "transactionEntryId"])
  );

  return cleanedData;
}

// Check transaction status
export async function checkTransactionStatus(
  transactionId: number
): Promise<Transaction> {
  const res = await api.post<ApiEnvelope<Transaction>>(
    `/smartpay/transaction/check-status`,
    { transactionId }
  );
  return res.data.data;
}